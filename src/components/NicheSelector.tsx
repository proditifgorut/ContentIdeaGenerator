import React from 'react';
import { Sparkles, Loader2 } from 'lucide-react';

interface NicheSelectorProps {
  selectedNiche: string;
  customNiche: string;
  onNicheChange: (niche: string) => void;
  onCustomNicheChange: (niche: string) => void;
  onGenerate: () => void;
  isGenerating: boolean;
}

const popularNiches = [
  { id: 'teknologi', label: 'Teknologi & Gadget', icon: '💻' },
  { id: 'bisnis', label: 'Bisnis & Kewirausahaan', icon: '💼' },
  { id: 'kesehatan', label: 'Kesehatan & Fitness', icon: '💪' },
  { id: 'kecantikan', label: 'Kecantikan & Fashion', icon: '💄' },
  { id: 'kuliner', label: 'Kuliner & Resep', icon: '🍳' },
  { id: 'travel', label: 'Travel & Wisata', icon: '✈️' },
  { id: 'pendidikan', label: 'Pendidikan & Tutorial', icon: '📚' },
  { id: 'lifestyle', label: 'Lifestyle & Hobi', icon: '🎨' },
  { id: 'custom', label: 'Niche Kustom', icon: '✨' },
];

const NicheSelector: React.FC<NicheSelectorProps> = ({
  selectedNiche,
  customNiche,
  onNicheChange,
  onCustomNicheChange,
  onGenerate,
  isGenerating,
}) => {
  const isValid = selectedNiche && (selectedNiche !== 'custom' || customNiche.trim());

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 border border-gray-100">
      <div className="space-y-6">
        <div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">
            Pilih Niche Konten Anda
          </h2>
          <p className="text-sm text-gray-600">
            Pilih kategori niche atau masukkan niche kustom Anda sendiri
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {popularNiches.map((niche) => (
            <button
              key={niche.id}
              onClick={() => onNicheChange(niche.id)}
              className={`p-4 rounded-xl border-2 transition-all duration-200 text-left hover:shadow-md ${
                selectedNiche === niche.id
                  ? 'border-purple-500 bg-purple-50 shadow-md'
                  : 'border-gray-200 hover:border-purple-300'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">{niche.icon}</span>
                <span className="text-sm font-medium text-gray-900">
                  {niche.label}
                </span>
              </div>
            </button>
          ))}
        </div>

        {selectedNiche === 'custom' && (
          <div className="animate-fadeIn">
            <label htmlFor="customNiche" className="block text-sm font-medium text-gray-700 mb-2">
              Masukkan Niche Kustom
            </label>
            <input
              type="text"
              id="customNiche"
              value={customNiche}
              onChange={(e) => onCustomNicheChange(e.target.value)}
              placeholder="Contoh: Gaming, Investasi Kripto, Parenting..."
              className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:outline-none transition-colors"
            />
          </div>
        )}

        <button
          onClick={onGenerate}
          disabled={!isValid || isGenerating}
          className={`w-full py-4 px-6 rounded-xl font-semibold text-white transition-all duration-200 flex items-center justify-center gap-2 ${
            !isValid || isGenerating
              ? 'bg-gray-300 cursor-not-allowed'
              : 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 shadow-lg hover:shadow-xl'
          }`}
        >
          {isGenerating ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Menghasilkan Ide...
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5" />
              Generate Ide Konten
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default NicheSelector;
