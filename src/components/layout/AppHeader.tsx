// src/components/layout/AppHeader.tsx
import React from 'react';
import { Sparkles } from 'lucide-react';

const AppHeader: React.FC = () => {
  return (
    <header className="bg-white/70 backdrop-blur-sm border-b border-gray-200/50 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-4">
        <div className="flex items-center justify-center space-x-3">
          <div className="p-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl">
            <Sparkles className="h-6 w-6 text-white" />
          </div>
          <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            AI Content Generator
          </h1>
        </div>
      </div>
    </header>
  );
};

export default AppHeader;