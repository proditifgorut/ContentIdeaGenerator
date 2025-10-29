import React, { useState } from 'react';
import { Calendar, Copy, Check, Bookmark, Share2 } from 'lucide-react';
import { ContentIdea } from '../types';

interface ContentIdeasProps {
  ideas: ContentIdea[];
  niche: string;
}

const ContentIdeas: React.FC<ContentIdeasProps> = ({ ideas, niche }) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [savedIdeas, setSavedIdeas] = useState<Set<string>>(new Set());

  const handleCopy = (idea: ContentIdea) => {
    const text = `${idea.title}\n\nDeskripsi: ${idea.description}\n\nPlatform: ${idea.platform.join(', ')}\n\nTipe: ${idea.type}`;
    navigator.clipboard.writeText(text);
    setCopiedId(idea.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleSave = (ideaId: string) => {
    setSavedIdeas((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(ideaId)) {
        newSet.delete(ideaId);
      } else {
        newSet.add(ideaId);
      }
      return newSet;
    });
  };

  const platformColors: Record<string, string> = {
    Instagram: 'bg-pink-100 text-pink-700',
    TikTok: 'bg-cyan-100 text-cyan-700',
    YouTube: 'bg-red-100 text-red-700',
    Twitter: 'bg-blue-100 text-blue-700',
    LinkedIn: 'bg-indigo-100 text-indigo-700',
    Blog: 'bg-green-100 text-green-700',
    Facebook: 'bg-blue-100 text-blue-700',
  };

  const typeColors: Record<string, string> = {
    Video: 'bg-purple-100 text-purple-700',
    Carousel: 'bg-orange-100 text-orange-700',
    Artikel: 'bg-teal-100 text-teal-700',
    Thread: 'bg-yellow-100 text-yellow-700',
    Infografis: 'bg-rose-100 text-rose-700',
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              Ide Konten untuk {niche.charAt(0).toUpperCase() + niche.slice(1)}
            </h2>
            <p className="text-sm text-gray-600 mt-1">
              {ideas.length} ide konten kreatif untuk Anda
            </p>
          </div>
          <Calendar className="w-8 h-8 text-purple-600" />
        </div>
      </div>

      <div className="grid gap-6">
        {ideas.map((idea, index) => (
          <div
            key={idea.id}
            className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden group"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-3xl">{idea.emoji}</span>
                    <h3 className="text-xl font-bold text-gray-900 group-hover:text-purple-600 transition-colors">
                      {idea.title}
                    </h3>
                  </div>
                  <p className="text-gray-600 leading-relaxed">
                    {idea.description}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mb-4">
                {idea.platform.map((platform) => (
                  <span
                    key={platform}
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      platformColors[platform] || 'bg-gray-100 text-gray-700'
                    }`}
                  >
                    {platform}
                  </span>
                ))}
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium ${
                    typeColors[idea.type] || 'bg-gray-100 text-gray-700'
                  }`}
                >
                  {idea.type}
                </span>
              </div>

              {idea.hashtags && idea.hashtags.length > 0 && (
                <div className="mb-4">
                  <p className="text-sm text-gray-500 mb-2">Saran Hashtag:</p>
                  <div className="flex flex-wrap gap-2">
                    {idea.hashtags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="text-xs text-purple-600 bg-purple-50 px-2 py-1 rounded"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                <div className="flex gap-2">
                  <button
                    onClick={() => handleCopy(idea)}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700 transition-colors text-sm font-medium"
                  >
                    {copiedId === idea.id ? (
                      <>
                        <Check className="w-4 h-4" />
                        Tersalin!
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        Salin
                      </>
                    )}
                  </button>

                  <button
                    onClick={() => handleSave(idea.id)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors text-sm font-medium ${
                      savedIdeas.has(idea.id)
                        ? 'bg-purple-100 text-purple-700'
                        : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                    }`}
                  >
                    <Bookmark
                      className={`w-4 h-4 ${savedIdeas.has(idea.id) ? 'fill-current' : ''}`}
                    />
                    {savedIdeas.has(idea.id) ? 'Tersimpan' : 'Simpan'}
                  </button>
                </div>

                <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-purple-600 hover:bg-purple-700 text-white transition-colors text-sm font-medium">
                  <Share2 className="w-4 h-4" />
                  Bagikan
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ContentIdeas;
