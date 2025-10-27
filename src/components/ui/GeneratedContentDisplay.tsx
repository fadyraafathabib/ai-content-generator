// src/components/ui/GeneratedContentDisplay.tsx
import React from 'react';
import { Sparkles, Globe } from 'lucide-react';
import type { ContentType, Language } from '../../types';

interface GeneratedContentDisplayProps {
  content: string;
  contentType: ContentType;
  language: Language;
}

const getContentTypeLabel = (type: ContentType): string => {
  const labels: Record<ContentType, string> = {
    article: 'مقال',
    ad: 'إعلان',
    product: 'وصف منتج',
  };
  return labels[type];
};

const getLanguageLabel = (lang: Language): string => {
  const langMap: Record<Language, string> = {
    en: 'English',
    ar: 'العربية',
    es: 'Español',
    fr: 'Français',
  };
  return langMap[lang];
};

const GeneratedContentDisplay: React.FC<GeneratedContentDisplayProps> = ({
  content,
  contentType,
  language,
}) => {
  return (
    <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8 mb-8 animate-in fade-in duration-500">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <Sparkles className="h-5 w-5 text-blue-600" />
          <h3 className="text-lg font-semibold text-gray-900">Generated Content</h3>
        </div>
        <div className="flex items-center space-x-2 text-sm text-gray-500">
          <Globe className="h-4 w-4" />
          <span>{getLanguageLabel(language)}</span>
          <span>•</span>
          <span>{getContentTypeLabel(contentType)}</span>
        </div>
      </div>
      <div className="prose prose-lg max-w-none">
        <p className="text-gray-700 leading-relaxed text-lg whitespace-pre-wrap">
          {content}
        </p>
      </div>
      <div className="mt-6 pt-6 border-t border-gray-100">
        <p className="text-sm text-gray-500 flex items-center space-x-1">
          <Sparkles className="h-4 w-4" />
          <span>AI-generated content • Use responsibly</span>
        </p>
      </div>
    </div>
  );
};

export default GeneratedContentDisplay;