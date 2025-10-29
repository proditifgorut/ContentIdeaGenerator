import React, { useState } from 'react';
import Header from './components/Header';
import NicheSelector from './components/NicheSelector';
import ContentIdeas from './components/ContentIdeas';
import { ContentIdea } from './types';
import { generateContentIdeas } from './utils/ideaGenerator';

function App() {
  const [selectedNiche, setSelectedNiche] = useState<string>('');
  const [customNiche, setCustomNiche] = useState<string>('');
  const [ideas, setIdeas] = useState<ContentIdea[]>([]);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);

  const handleGenerateIdeas = () => {
    const niche = selectedNiche === 'custom' ? customNiche : selectedNiche;
    
    if (!niche) return;

    setIsGenerating(true);
    
    setTimeout(() => {
      const generatedIdeas = generateContentIdeas(niche);
      setIdeas(generatedIdeas);
      setIsGenerating(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      <Header />
      
      <main className="container mx-auto px-4 py-8 md:py-12">
        <div className="max-w-4xl mx-auto space-y-8">
          <NicheSelector
            selectedNiche={selectedNiche}
            customNiche={customNiche}
            onNicheChange={setSelectedNiche}
            onCustomNicheChange={setCustomNiche}
            onGenerate={handleGenerateIdeas}
            isGenerating={isGenerating}
          />

          {ideas.length > 0 && (
            <ContentIdeas ideas={ideas} niche={selectedNiche === 'custom' ? customNiche : selectedNiche} />
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
