import React from 'react';
import { FileText, Megaphone, Package } from 'lucide-react';
import type { ContentType } from '../../types';

interface ContentTypeSelectorProps {
  value: ContentType;
  onChange: (value: ContentType) => void;
}

const contentTypeOptions = [
  { value: 'article', label: 'مقال', icon: FileText },
  { value: 'ad', label: 'إعلان', icon: Megaphone },
  { value: 'product', label: 'وصف منتج', icon: Package },
] as const;

const ContentTypeSelector: React.FC<ContentTypeSelectorProps> = ({ value, onChange }) => {
  return (
    <div>
      <label className="block text-sm font-semibold text-gray-700 mb-3">
        Content Type
      </label>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {contentTypeOptions.map((option) => {
          const Icon = option.icon;
          return (
            <button
              key={option.value}
              type="button"
              onClick={() => onChange(option.value)}
              className={`p-4 rounded-xl border-2 transition-all duration-200 flex flex-col items-center space-y-2 ${
                value === option.value
                  ? 'border-blue-500 bg-blue-50 text-blue-700'
                  : 'border-gray-200 hover:border-gray-300 text-gray-600'
              }`}
            >
              <Icon className="h-5 w-5" />
              <span className="font-medium text-sm">{option.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default ContentTypeSelector;