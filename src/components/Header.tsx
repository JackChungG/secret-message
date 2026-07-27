import React from 'react';
import { Heart, Sparkles, History, PlusCircle, Lock } from 'lucide-react';
import { AppMode } from '../types';

interface HeaderProps {
  mode: AppMode;
  setMode: (mode: AppMode) => void;
  savedCount: number;
}

export const Header: React.FC<HeaderProps> = ({ mode, setMode, savedCount }) => {
  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-slate-900/80 border-b border-rose-900/30 text-white">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo & Brand */}
        <div 
          className="flex items-center space-x-3 cursor-pointer group"
          onClick={() => setMode('editor')}
        >
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-rose-500 to-pink-400 flex items-center justify-center shadow-lg shadow-rose-500/30 group-hover:scale-105 transition-transform duration-300">
            <Heart className="w-5 h-5 text-white fill-white animate-pulse" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-wide bg-gradient-to-r from-rose-200 via-pink-100 to-amber-200 bg-clip-text text-transparent flex items-center gap-1.5">
              密語傳情 <span className="text-xs font-normal px-2 py-0.5 rounded-full bg-rose-500/20 border border-rose-400/30 text-rose-300 hidden sm:inline-block">Secret Message</span>
            </h1>
            <p className="text-xs text-rose-300/70 hidden sm:block">專屬你的浪漫加密心意書信</p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center space-x-2 sm:space-x-3">
          {mode === 'recipient' ? (
            <button
              onClick={() => {
                // Clear hash and switch to editor
                window.location.hash = '';
                setMode('editor');
              }}
              className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rose-500/20 hover:bg-rose-500/30 text-rose-200 border border-rose-500/40 text-xs sm:text-sm font-medium transition-all"
            >
              <PlusCircle className="w-4 h-4 text-rose-400" />
              <span>我也要寫密語</span>
            </button>
          ) : (
            <>
              <button
                onClick={() => setMode('editor')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all ${
                  mode === 'editor'
                    ? 'bg-rose-500 text-white shadow-md shadow-rose-500/30'
                    : 'bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700'
                }`}
              >
                <Sparkles className="w-4 h-4" />
                <span>撰寫密語</span>
              </button>

              <button
                onClick={() => setMode('history')}
                className={`relative flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all ${
                  mode === 'history'
                    ? 'bg-rose-500 text-white shadow-md shadow-rose-500/30'
                    : 'bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700'
                }`}
              >
                <History className="w-4 h-4" />
                <span>歷史紀錄</span>
                {savedCount > 0 && (
                  <span className="ml-0.5 px-1.5 py-0.2 text-[10px] bg-rose-500/80 text-white rounded-full font-bold">
                    {savedCount}
                  </span>
                )}
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
};
