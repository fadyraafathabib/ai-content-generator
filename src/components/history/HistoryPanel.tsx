// src/components/history/HistoryPanel.tsx
import React from 'react';
import { Clock, Sparkles } from 'lucide-react';
import type { HistoryItem } from '../../types';

interface HistoryPanelProps {
  history: HistoryItem[];
  onClear: () => void;
}

const getContentTypeLabel = (type: string): string => {
  const labels: Record<string, string> = {
    article: 'مقال',
    ad: 'إعلان',
    product: 'وصف منتج',
  };
  return labels[type] || type;
};

const getLanguageLabel = (lang: string): string => {
  const langMap: Record<string, string> = {
    en: 'English',
    ar: 'العربية',
    es: 'Español',
    fr: 'Français',
  };
  return langMap[lang] || lang;
};

const HistoryPanel: React.FC<HistoryPanelProps> = ({ history, onClear }) => {
  return (
    <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-2">
          <Clock className="h-5 w-5 text-gray-600" />
          <h3 className="text-xl font-semibold text-gray-900">Generation History</h3>
        </div>
        <button
          onClick={onClear}
          className="text-sm text-red-600 hover:text-red-700 font-medium"
        >
          Clear History
        </button>
      </div>
      <div className="space-y-4 max-h-96 overflow-y-auto">
        {history.map((item) => (
          <div
            key={item.id}
            className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors"
          >
            <div className="flex items-start justify-between mb-2">
              <div className="flex-1">
                <h4 className="font-medium text-gray-900">{item.topic}</h4>
                <div className="flex items-center space-x-2 text-sm text-gray-500 mt-1">
                  <span>{getContentTypeLabel(item.contentType)}</span>
                  <span>•</span>
                  <span>{getLanguageLabel(item.language)}</span>
                  <span>•</span>
                  <span>
                    {new Date(item.timestamp).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </span>
                </div>
              </div>
            </div>
            <p className="text-gray-700 text-sm mt-2 line-clamp-2">{item.content}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HistoryPanel;