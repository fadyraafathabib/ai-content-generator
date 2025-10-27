// src/components/ui/TopicInput.tsx
import React from 'react';
import { MessageSquare } from 'lucide-react';

interface TopicInputProps {
  value: string;
  onChange: (value: string) => void;
  error: string;
  isLoading: boolean;
}

const TopicInput: React.FC<TopicInputProps> = ({ value, onChange, error, isLoading }) => {
  return (
    <div>
      <label htmlFor="topic" className="block text-sm font-semibold text-gray-700 mb-2">
        Enter your topic
      </label>
      <div className="relative">
        <input
          type="text"
          id="topic"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="e.g., Artificial Intelligence, Healthy Living, Digital Marketing..."
          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all duration-200 text-lg"
          disabled={isLoading}
        />
        <MessageSquare className="absolute right-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
      </div>
      {error && <p className="mt-2 text-sm text-red-600 font-medium">{error}</p>}
    </div>
  );
};

export default TopicInput;