import React from 'react';
import { THEME_OPTIONS } from '../data/themes';
import { LetterContent, ThemeId } from '../types';
import { Heart, Feather, Bookmark } from 'lucide-react';

interface LetterCardProps {
  themeId: ThemeId;
  letter: LetterContent;
  isUnlocked?: boolean;
}

export const LetterCard: React.FC<LetterCardProps> = ({
  themeId,
  letter,
  isUnlocked = true,
}) => {
  const theme = THEME_OPTIONS.find((t) => t.id === themeId) || THEME_OPTIONS[0];

  return (
    <div
      className={`relative w-full rounded-3xl p-6 sm:p-10 transition-all duration-700 shadow-2xl overflow-hidden border ${theme.gradientClass} ${theme.borderColor}`}
    >
      {/* Decorative Envelope Lines / Paper Grain Pattern */}
      <div className="absolute inset-0 opacity-[0.04] bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

      {/* Wax Seal / Top Ribbon */}
      <div className="absolute top-0 right-8 transform -translate-y-1">
        <div className="w-12 h-16 bg-gradient-to-b from-rose-600 to-rose-800 rounded-b-xl shadow-md border-x border-b border-rose-500 flex flex-col items-center justify-end pb-2">
          <div className="w-6 h-6 rounded-full bg-amber-400/90 border border-amber-200 flex items-center justify-center shadow-inner">
            <Heart className="w-3.5 h-3.5 text-rose-900 fill-rose-900" />
          </div>
        </div>
      </div>

      {/* Floating corner stickers */}
      {letter.stickers && letter.stickers.length > 0 && (
        <div className="absolute top-4 left-4 flex gap-1.5 opacity-80 pointer-events-none">
          {letter.stickers.map((s, idx) => (
            <span key={idx} className="text-xl sm:text-2xl animate-pulse">
              {s}
            </span>
          ))}
        </div>
      )}

      {/* Inner Parchment Card Area */}
      <div
        className={`relative rounded-2xl p-6 sm:p-8 backdrop-blur-md border ${theme.cardBgClass} transition-all`}
      >
        {/* Letter Header */}
        <div className="border-b border-slate-900/10 pb-4 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <span
              className="text-xs font-semibold tracking-widest uppercase opacity-60 block mb-1"
              style={{ color: letter.textColor }}
            >
              LETTER FOR YOU
            </span>
            <h3
              className="text-xl sm:text-2xl font-bold tracking-tight"
              style={{
                color: letter.textColor,
                fontFamily: letter.fontFamily,
              }}
            >
              {letter.recipient || '致 最親愛的你'}
            </h3>
          </div>

          <div className="flex items-center gap-1.5 text-xs opacity-75" style={{ color: letter.textColor }}>
            <Feather className="w-3.5 h-3.5" />
            <span className="font-medium">{letter.date || '特別的這一天'}</span>
          </div>
        </div>

        {/* Letter Title if exists */}
        {letter.title && (
          <h4
            className="text-lg sm:text-xl font-bold mb-5 text-center tracking-wide underline decoration-rose-400/50 underline-offset-8"
            style={{
              color: letter.textColor,
              fontFamily: letter.fontFamily,
            }}
          >
            {letter.title}
          </h4>
        )}

        {/* Letter Body Text */}
        <div
          className="leading-relaxed min-h-[160px] whitespace-pre-wrap transition-all break-words"
          style={{
            fontFamily: letter.fontFamily,
            fontSize: `${letter.fontSize}px`,
            color: letter.textColor,
            textAlign: letter.alignment,
            fontWeight: letter.isBold ? '700' : '400',
            fontStyle: letter.isItalic ? 'italic' : 'normal',
            textDecoration: letter.isUnderline ? 'underline' : 'none',
          }}
        >
          {letter.body || '（尚未輸入密語內文...）'}
        </div>

        {/* Letter Footer Signature */}
        <div className="mt-8 pt-4 border-t border-slate-900/10 flex flex-col items-end">
          <span
            className="text-xs opacity-60 italic mb-1"
            style={{ color: letter.textColor }}
          >
            Sincerely yours,
          </span>
          <span
            className="text-base sm:text-lg font-bold"
            style={{
              color: letter.textColor,
              fontFamily: letter.fontFamily,
            }}
          >
            {letter.sender || '與你心意相通的人'}
          </span>
        </div>
      </div>

      {/* Decorative Bottom Stamp Accent */}
      <div className="mt-4 flex items-center justify-between opacity-50 text-[10px] tracking-wider uppercase font-mono px-2">
        <span className="flex items-center gap-1">
          <Bookmark className="w-3 h-3 text-rose-500" /> SECRET MESSAGE SEALED
        </span>
        <span>Your Friend Forever</span>
      </div>
    </div>
  );
};
