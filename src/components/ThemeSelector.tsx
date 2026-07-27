import React from 'react';
import { THEME_OPTIONS } from '../data/themes';
import { ThemeId } from '../types';
import { Check, Palette } from 'lucide-react';

interface ThemeSelectorProps {
  selectedThemeId: ThemeId;
  onSelectTheme: (id: ThemeId) => void;
}

export const ThemeSelector: React.FC<ThemeSelectorProps> = ({
  selectedThemeId,
  onSelectTheme,
}) => {
  return (
    <div className="bg-slate-800/80 rounded-2xl p-5 border border-slate-700/60 shadow-xl backdrop-blur-sm">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-8 h-8 rounded-lg bg-rose-500/20 text-rose-400 flex items-center justify-center">
          <Palette className="w-4 h-4" />
        </div>
        <div>
          <h2 className="text-lg font-bold text-slate-100">步驟一：選擇書信背景主題</h2>
          <p className="text-xs text-slate-400">精選 5 款柔和浪漫的風格漸層與紋理</p>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {THEME_OPTIONS.map((theme) => {
          const isSelected = theme.id === selectedThemeId;
          return (
            <button
              key={theme.id}
              onClick={() => onSelectTheme(theme.id)}
              className={`relative group rounded-xl p-3 text-left transition-all duration-300 flex flex-col justify-between h-32 border ${
                isSelected
                  ? 'ring-2 ring-rose-400 border-rose-500 shadow-lg shadow-rose-950/40 scale-[1.02]'
                  : 'border-slate-700/80 hover:border-slate-600 bg-slate-900/50 hover:bg-slate-900/80'
              }`}
            >
              {/* Background preview block */}
              <div
                className={`w-full h-14 rounded-lg bg-gradient-to-br ${theme.previewGradient} flex items-center justify-center shadow-inner relative overflow-hidden`}
              >
                {/* Pattern overlay simulation */}
                <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:8px_8px]" />
                
                {isSelected && (
                  <div className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-rose-500 text-white flex items-center justify-center shadow-md animate-bounce">
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  </div>
                )}
                <span className="text-xs font-serif font-bold text-slate-800/80 bg-white/40 backdrop-blur-xs px-2 py-0.5 rounded-full">
                  ABC
                </span>
              </div>

              {/* Text info */}
              <div className="mt-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-slate-200 group-hover:text-rose-300 transition-colors">
                    {theme.name}
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 line-clamp-1">{theme.subtitle}</p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
