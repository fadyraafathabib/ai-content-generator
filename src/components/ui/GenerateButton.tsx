// src/components/ui/GenerateButton.tsx
import React from 'react';
import { Send, Loader2 } from 'lucide-react';

interface GenerateButtonProps {
  isLoading: boolean;
  topic: string;
}

const GenerateButton: React.FC<GenerateButtonProps> = ({ isLoading, topic }) => {
  return (
    <button
      type="submit"
      disabled={isLoading || !topic.trim()}
      className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:from-gray-400 disabled:to-gray-400 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-200 flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 disabled:transform-none disabled:cursor-not-allowed"
    >
      {isLoading ? (
        <>
          <Loader2 className="h-5 w-5 animate-spin" />
          <span>Generating Content...</span>
        </>
      ) : (
        <>
          <Send className="h-5 w-5" />
          <span>Generate Content</span>
        </>
      )}
    </button>
  );
};

export default GenerateButton;