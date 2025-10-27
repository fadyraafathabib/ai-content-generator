// src/utils/contentGenerator.ts
import type{ ContentType, Language } from '../types';

// خريطة لترجمة نوع المحتوى إلى تعليمات واضحة

export const generateContentFromBackend = async (
  topic: string,
  contentType: ContentType,
  language: Language
): Promise<string> => {
  const response = await fetch('http://localhost:5000/api/generate', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ topic, contentType, language }),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error || 'Failed to generate content');
  }

  const data = await response.json();
  return data.content;
};