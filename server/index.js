// server/index.js
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, './.env') });
console.log('Loaded API Key:', process.env.OPENAI_API_KEY ? '✅ Yes' : '❌ No');
const express = require('express');
const cors = require('cors');
const { OpenAI } = require('openai');

const app = express();
const PORT = process.env.PORT || 5000;

// تهيئة OpenAI
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// السماح بطلبات من localhost:5173 (Vite) أو 3000 (CRA)
app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:3000'],
  credentials: true
}));

// تحليل JSON في الطلبات
app.use(express.json());

// دالة إنشاء prompt حسب النوع واللغة
const getContentPrompt = (contentType, topic, language) => {
  const languageNames = {
    en: 'English',
    ar: 'Arabic',
    es: 'Spanish',
    fr: 'French',
  };

  const langName = languageNames[language] || 'English';

  const prompts = {
    article: `Write a professional, well-structured article in ${langName} about: "${topic}". The article should be informative, engaging, and around 150-200 words.`,
    ad: `Create a persuasive and catchy advertisement in ${langName} for: "${topic}". Use emojis, strong call-to-action, and marketing language. Keep it under 100 words.`,
    product: `Write a compelling product description in ${langName} for: "${topic}". Highlight benefits, features, and why customers should buy it. Keep it under 120 words.`,
  };

  return prompts[contentType] || prompts.article;
};

// نقطة النهاية (endpoint) للحصول على المحتوى
app.post('/api/generate', async (req, res) => {
  try {
    const { topic, contentType, language } = req.body;

    // التحقق من المدخلات
    if (!topic || !contentType || !language) {
      return res.status(400).json({ error: 'Missing required fields: topic, contentType, language' });
    }

    if (!['article', 'ad', 'product'].includes(contentType)) {
      return res.status(400).json({ error: 'Invalid contentType' });
    }

    if (!['en', 'ar', 'es', 'fr'].includes(language)) {
      return res.status(400).json({ error: 'Invalid language' });
    }

    // إنشاء الـ prompt
    const prompt = getContentPrompt(contentType, topic, language);

    // إرسال الطلب إلى OpenAI
    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini', // يمكنك تغييره إلى 'gpt-4o' إذا أردت
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.7,
      max_tokens: 300,
    });

    const content = completion.choices[0].message.content.trim();

    // إرجاع النتيجة
    res.json({ content });
  } catch (error) {
    console.error('Server error:', error);
    if (error.status === 401) {
      res.status(500).json({ error: 'Invalid OpenAI API key. Please check your server configuration.' });
    } else if (error.status === 429) {
      res.status(500).json({ error: 'OpenAI quota exceeded. Please check your usage.' });
    } else {
      res.status(500).json({ error: 'Failed to generate content. Please try again later.' });
    }
  }
});

// بدء الخادم
app.listen(PORT, '0.0.0.0', () => {
  console.log(`✅ AI Content Generator Backend running on http://localhost:${PORT}`);
});