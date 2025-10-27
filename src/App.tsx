// src/App.tsx
import React, { useState } from 'react';
import AppLayout from './components/layout/AppLayout';
import TopicInput from './components/ui/TopicInput';
import ContentTypeSelector from './components/selectors/ContentTypeSelector';
import LanguageSelector from './components/selectors/LanguageSelector';
import GenerateButton from './components/ui/GenerateButton';
import GeneratedContentDisplay from './components/ui/GeneratedContentDisplay';
import HistoryPanel from './components/history/HistoryPanel';
import { useContentHistory } from './hooks/useContentHistory';
import type { ContentType, Language } from './types';
import { generateContentFromBackend } from './utils/contentGenerator';
const App: React.FC = () => {
  const [topic, setTopic] = useState('');
  const [contentType, setContentType] = useState<ContentType>('article');
  const [language, setLanguage] = useState<Language>('en');
  const [generatedContent, setGeneratedContent] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const { history, addToHistory, clearHistory } = useContentHistory();



const handleGenerate = async (e: React.FormEvent) => {
  e.preventDefault();
  if (!topic.trim()) {
    setError('Please enter a topic');
    return;
  }

  setIsLoading(true);
  setError('');
  setGeneratedContent('');

  try {
    const content = await generateContentFromBackend(topic, contentType, language);
    setGeneratedContent(content);
    addToHistory({ topic, contentType, language, content });
  } catch (err: unknown) {
    console.error(err);
    if (err instanceof Error) {
      setError(err.message);
    } else {
      setError('Failed to generate content. Please try again.');
    }
  } finally {
    setIsLoading(false);
  }
};

  return (
    <AppLayout>
      <form onSubmit={handleGenerate} className="space-y-6">
        <TopicInput
          value={topic}
          onChange={setTopic}
          error={error}
          isLoading={isLoading}
        />
        <ContentTypeSelector value={contentType} onChange={setContentType} />
        <LanguageSelector value={language} onChange={setLanguage} />
        <GenerateButton isLoading={isLoading} topic={topic} />
      </form>

      {generatedContent && (
        <GeneratedContentDisplay
          content={generatedContent}
          contentType={contentType}
          language={language}
        />
      )}

      {history.length > 0 && (
        <HistoryPanel
          history={history}
          onClear={clearHistory}
        />
      )}
    </AppLayout>
  );
};

export default App;
