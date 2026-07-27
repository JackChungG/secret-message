import React, { useState, useEffect, useRef } from 'react';
import { SecretMessagePayload } from '../types';
import { verifyPassword } from '../utils/encoder';
import { PRESET_MUSIC_TRACKS, playSynthMelody, stopSynthMelody } from '../data/music';
import { LetterCard } from './LetterCard';
import {
  Lock,
  Unlock,
  KeyRound,
  AlertTriangle,
  Heart,
  Music,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Sparkles,
  HelpCircle,
  PlusCircle,
  Disc,
} from 'lucide-react';

interface RecipientLockViewProps {
  payload: SecretMessagePayload;
  onCreateNew: () => void;
}

export const RecipientLockView: React.FC<RecipientLockViewProps> = ({
  payload,
  onCreateNew,
}) => {
  const [passwordInput, setPasswordInput] = useState('');
  const [isUnlocked, setIsUnlocked] = useState(!payload.passwordHash); // If no password set, start unlocked
  const [errorMessage, setErrorMessage] = useState('');
  const [shake, setShake] = useState(false);
  
  // Audio state
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Heart particle confetti effect state on unlock
  const [showHearts, setShowHearts] = useState(false);

  useEffect(() => {
    // If no password, automatically trigger music on user interaction
    if (!payload.passwordHash) {
      setIsUnlocked(true);
      triggerMusicPlay();
    }
    return () => {
      stopMusic();
    };
  }, [payload]);

  const triggerMusicPlay = () => {
    if (isPlayingMusic) return;

    if (payload.musicId === 'custom' && payload.customAudioData) {
      const audio = new Audio(payload.customAudioData);
      audioRef.current = audio;
      audio.volume = isMuted ? 0 : 0.7;
      audio.play().catch(() => {});
      setIsPlayingMusic(true);
      audio.onended = () => setIsPlayingMusic(false);
    } else {
      const preset = PRESET_MUSIC_TRACKS.find((m) => m.id === payload.musicId);
      if (preset && preset.src) {
        const audio = new Audio(preset.src);
        audioRef.current = audio;
        audio.volume = isMuted ? 0 : 0.7;
        audio.play().then(() => {
          setIsPlayingMusic(true);
        }).catch(() => {
          // Fallback Web Audio synth
          playSynthMelody(payload.musicId);
          setIsPlayingMusic(true);
        });
        audio.onended = () => setIsPlayingMusic(false);
      } else {
        playSynthMelody(payload.musicId || 'piano-romance');
        setIsPlayingMusic(true);
      }
    }
  };

  const stopMusic = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }
    stopSynthMelody();
    setIsPlayingMusic(false);
  };

  const handleUnlockSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (verifyPassword(passwordInput, payload.passwordHash)) {
      setIsUnlocked(true);
      setShowHearts(true);
      triggerMusicPlay();

      setTimeout(() => setShowHearts(false), 4000);
    } else {
      setShake(true);
      setErrorMessage('密碼不正確，請重新輸入！');
      setTimeout(() => setShake(false), 600);
    }
  };

  const toggleMusicPlayPause = () => {
    if (isPlayingMusic) {
      stopMusic();
    } else {
      triggerMusicPlay();
    }
  };

  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !isMuted;
    }
    setIsMuted(!isMuted);
  };

  const activeTrackName =
    payload.musicId === 'custom'
      ? payload.customAudioName || '專屬音樂與語音'
      : PRESET_MUSIC_TRACKS.find((m) => m.id === payload.musicId)?.title || '浪漫抒情曲';

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center py-6 px-4 relative">
      {/* Floating Particle Confetti on Unlock */}
      {showHearts && (
        <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
          {Array.from({ length: 24 }).map((_, i) => (
            <div
              key={i}
              className="absolute animate-bounce text-2xl"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 80}%`,
                animationDuration: `${1.5 + Math.random() * 2.5}s`,
                fontSize: `${18 + Math.random() * 24}px`,
                opacity: 0.85,
              }}
            >
              {payload.unlockIcon || '❤️'}
            </div>
          ))}
        </div>
      )}

      {!isUnlocked ? (
        /* LOCKED STATE VIEW */
        <div
          className={`max-w-md w-full bg-slate-900/90 border border-rose-900/40 rounded-3xl p-6 sm:p-8 shadow-2xl backdrop-blur-md space-y-6 text-center text-slate-100 relative overflow-hidden transition-transform ${
            shake ? 'animate-shake border-rose-500 ring-2 ring-rose-500' : ''
          }`}
        >
          {/* Top Lock Badge */}
          <div className="relative mx-auto w-20 h-20 rounded-full bg-gradient-to-tr from-rose-600 via-rose-500 to-pink-400 p-0.5 shadow-xl shadow-rose-950/60">
            <div className="w-full h-full bg-slate-950 rounded-full flex items-center justify-center">
              <Lock className="w-9 h-9 text-rose-400 animate-pulse" />
            </div>
          </div>

          {/* Prominent Required Warning Message */}
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-rose-500/20 text-rose-300 text-xs font-bold border border-rose-500/30">
              <AlertTriangle className="w-3.5 h-3.5" /> 密語已加密封存
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-rose-200 tracking-tight leading-snug">
              「不要想偷看別人的密語，請輸入密碼」
            </h2>
            <p className="text-xs text-slate-400">這是一封專屬加密信件，請輸入寄件人設定的解鎖密碼。</p>
          </div>

          {/* Password Hint if Available */}
          {payload.hint && (
            <div className="bg-slate-800/80 border border-slate-700/80 rounded-2xl p-3 text-xs text-slate-300 flex items-start gap-2 text-left">
              <HelpCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-amber-300">密碼提示: </span>
                <span>{payload.hint}</span>
              </div>
            </div>
          )}

          {/* Error Message Alert */}
          {errorMessage && (
            <div className="bg-rose-950/60 border border-rose-500/80 rounded-xl p-2.5 text-xs font-semibold text-rose-200 flex items-center justify-center gap-1.5 animate-pulse">
              <AlertTriangle className="w-4 h-4 text-rose-400" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* Password Unlock Form */}
          <form onSubmit={handleUnlockSubmit} className="space-y-4">
            <div className="relative">
              <input
                type="password"
                required
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                placeholder="請輸入解鎖密碼..."
                className="w-full bg-slate-950 border border-slate-700 focus:border-rose-500 rounded-xl px-4 py-3 text-center text-slate-100 text-base font-mono tracking-widest focus:outline-none transition-all"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-rose-500 via-pink-500 to-rose-600 hover:from-rose-600 hover:to-pink-600 text-white font-bold py-3.5 px-6 rounded-xl shadow-lg shadow-rose-500/30 flex items-center justify-center gap-2 text-sm transition-all transform active:scale-95"
            >
              <KeyRound className="w-4 h-4" />
              <span>解鎖密語 (Unlock Secret)</span>
            </button>
          </form>

          {/* Footer note */}
          <div className="text-[11px] text-slate-500">
            密語傳情 Secret Message &copy; 加密防窺保護
          </div>
        </div>
      ) : (
        /* UNLOCKED STATE VIEW */
        <div className="max-w-2xl w-full space-y-6 animate-fade-in">
          {/* Floating Music Controller Bar */}
          <div className="bg-slate-900/90 border border-rose-900/50 rounded-2xl p-3 shadow-xl backdrop-blur-md flex items-center justify-between gap-3 text-slate-200">
            <div className="flex items-center gap-2.5 min-w-0">
              <div
                className={`w-9 h-9 rounded-full bg-rose-500 text-white flex items-center justify-center shrink-0 ${
                  isPlayingMusic ? 'animate-spin' : ''
                }`}
              >
                <Disc className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <span className="text-[10px] uppercase font-mono tracking-wider text-rose-400 block">
                  BACKGROUND MUSIC
                </span>
                <span className="text-xs font-semibold text-slate-100 truncate block">
                  {activeTrackName}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={toggleMusicPlayPause}
                className="p-2 rounded-full bg-rose-500 text-white hover:bg-rose-600 transition-colors shadow-md"
                title={isPlayingMusic ? '暫停音樂' : '播放背景音樂'}
              >
                {isPlayingMusic ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
              </button>

              <button
                onClick={toggleMute}
                className="p-2 rounded-full bg-slate-800 text-slate-300 hover:text-white transition-colors"
                title={isMuted ? '取消靜音' : '靜音'}
              >
                {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Unlocked Letter Card */}
          <LetterCard themeId={payload.themeId} letter={payload.letter} isUnlocked={true} />

          {/* Bottom Actions */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-slate-800">
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <Sparkles className="w-4 h-4 text-rose-400" />
              <span>喜歡這封密語心意嗎？您也可以建立自己的專屬密語！</span>
            </div>

            <button
              onClick={onCreateNew}
              className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-rose-500 hover:bg-rose-600 text-white text-xs font-bold shadow-md shadow-rose-500/30 transition-all shrink-0"
            >
              <PlusCircle className="w-4 h-4" />
              <span>建立我的密語傳情</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
