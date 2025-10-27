// src/components/layout/AppLayout.tsx
import React from 'react';
import AppHeader from './AppHeader';

interface AppLayoutProps {
  children: React.ReactNode;
}

const AppLayout: React.FC<AppLayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <AppHeader />
      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Generate High-Quality Content Instantly
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Choose your content type, language, and topic to create professional content in seconds.
          </p>
        </div>

        {/* Input Card */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8 mb-8">
          {children}
        </div>

        {/* Features Section */}
        <FeaturesSection />
      </main>

      <footer className="mt-16 py-8 text-center text-gray-500 text-sm">
        <p>AI Content Generator • Powered by advanced AI technology</p>
      </footer>
    </div>
  );
};

// Keep FeaturesSection inside AppLayout for simplicity (or extract if reused)
const FeaturesSection: React.FC = () => {
  const features = [
    {
      title: 'Multiple Content Types',
      desc: 'Generate articles, advertisements, or product descriptions tailored to your specific needs.',
      icon: '📄',
    },
    {
      title: 'Multi-Language Support',
      desc: 'Create content in multiple languages including English, Arabic, Spanish, and French.',
      icon: '🌐',
    },
    {
      title: 'Generation History',
      desc: 'Keep track of all your generated content with our built-in history feature.',
      icon: '🕒',
    },
  ];

  return (
    <div className="grid md:grid-cols-3 gap-6 mt-16">
      {features.map((f, i) => (
        <div
          key={i}
          className="bg-white/60 backdrop-blur-sm rounded-xl p-6 border border-gray-200/50"
        >
          <div className="text-2xl mb-4">{f.icon}</div>
          <h4 className="font-semibold text-gray-900 mb-2">{f.title}</h4>
          <p className="text-gray-600 text-sm">{f.desc}</p>
        </div>
      ))}
    </div>
  );
};

export default AppLayout;