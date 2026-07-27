export type ThemeId = 'warm-cream' | 'cherry-blossom' | 'serene-sky' | 'gentle-lavender' | 'vintage-earth';

export interface ThemeOption {
  id: ThemeId;
  name: string;
  subtitle: string;
  gradientClass: string;
  cardBgClass: string;
  textColor: string;
  accentColor: string;
  borderColor: string;
  previewGradient: string;
  patternType: 'dots' | 'blossoms' | 'stars' | 'waves' | 'paper';
}

export interface MusicTrack {
  id: string;
  title: string;
  subtitle: string;
  genre: string;
  duration: string;
  src?: string; // URL if external stream
  synthFrequency?: number; // fallback synth key
}

export interface LetterContent {
  recipient: string;
  title: string;
  body: string;
  sender: string;
  date: string;
  fontFamily: string;
  fontSize: number; // in px
  textColor: string;
  alignment: 'left' | 'center' | 'right' | 'justify';
  isBold: boolean;
  isItalic: boolean;
  isUnderline: boolean;
  stickers: string[];
}

export interface SecretMessagePayload {
  id: string;
  themeId: ThemeId;
  letter: LetterContent;
  musicId: string;
  customAudioData?: string; // Base64 audio snippet if recorded/uploaded small
  customAudioName?: string;
  passwordHash: string; // Base64 / obf password
  hint?: string;
  unlockIcon?: string; // Custom celebration emoji/icon after unlock
  createdAt: number;
}

export type AppMode = 'editor' | 'preview' | 'recipient' | 'history';
