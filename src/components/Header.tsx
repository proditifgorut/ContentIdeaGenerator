import React from 'react';
import { Lightbulb, Sparkles } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-sm border-b border-gray-100">
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-center md:justify-start gap-3">
          <div className="relative">
            <Lightbulb className="w-8 h-8 text-purple-600" />
            <Sparkles className="w-4 h-4 text-yellow-500 absolute -top-1 -right-1 animate-pulse" />
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
              Content Idea Generator
            </h1>
            <p className="text-sm text-gray-600 mt-1">
              Hasilkan ide konten kreatif untuk niche Anda
            </p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
