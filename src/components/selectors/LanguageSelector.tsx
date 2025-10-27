import React from 'react';
import type { Language } from '../../types';

interface LanguageSelectorProps {
  value: Language;
  onChange: (value: Language) => void;
}

const languageOptions = [
  { value: 'en', label: 'English', flag: '🇺🇸' },
  { value: 'ar', label: 'العربية', flag: '🇸🇦' },
  { value: 'es', label: 'Español', flag: '🇪🇸' },
  { value: 'fr', label: 'Français', flag: '🇫🇷' },
] as const;

const LanguageSelector: React.FC<LanguageSelectorProps> = ({ value, onChange }) => {
  return (
    <div>
      <label className="block text-sm font-semibold text-gray-700 mb-3">
        Language
      </label>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {languageOptions.map((lang) => (
          <button
            key={lang.value}
            type="button"
            onClick={() => onChange(lang.value as Language)}
            className={`p-3 rounded-xl border-2 transition-all duration-200 flex items-center justify-center space-x-2 ${
              value === lang.value
                ? 'border-purple-500 bg-purple-50 text-purple-700'
                : 'border-gray-200 hover:border-gray-300 text-gray-600'
            }`}
          >
            <span className="text-lg">{lang.flag}</span>
            <span className="font-medium text-sm">{lang.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default LanguageSelector;