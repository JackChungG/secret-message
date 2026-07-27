import { MusicTrack } from '../types';

export const PRESET_MUSIC_TRACKS: MusicTrack[] = [
  {
    id: 'piano-romance',
    title: '《浪漫夢境》',
    subtitle: '溫柔抒情鋼琴獨奏',
    genre: '浪漫鋼琴',
    duration: '2:45',
    src: 'https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3?filename=romantic-piano-112199.mp3',
    synthFrequency: 440,
  },
  {
    id: 'cherry-vows',
    title: '《櫻花雨下的誓言》',
    subtitle: '弦樂與鋼琴交織的優雅樂章',
    genre: '抒情弦樂',
    duration: '3:12',
    src: 'https://cdn.pixabay.com/download/audio/2022/03/10/audio_c8c8a70c8a.mp3?filename=sweet-romance-10528.mp3',
    synthFrequency: 523.25,
  },
  {
    id: 'starry-whispers',
    title: '《星空下的密語》',
    subtitle: '微醺放鬆的 Lofi 低鳴吉他',
    genre: 'Lofi 療癒',
    duration: '2:18',
    src: 'https://cdn.pixabay.com/download/audio/2022/01/18/audio_d0a13f69d2.mp3?filename=lofi-study-112191.mp3',
    synthFrequency: 392,
  },
  {
    id: 'afternoon-sunshine',
    title: '《午後陽光抒情曲》',
    subtitle: '木吉他漫步的輕快暖音',
    genre: '木吉他手作',
    duration: '2:30',
    src: 'https://cdn.pixabay.com/download/audio/2021/11/24/audio_34199c0953.mp3?filename=acoustic-breeze-10488.mp3',
    synthFrequency: 329.63,
  },
  {
    id: 'eternal-promise',
    title: '《永恆的承諾》',
    subtitle: '古典水晶音樂盒叮咚聲',
    genre: '音樂盒八音盒',
    duration: '1:55',
    src: 'https://cdn.pixabay.com/download/audio/2022/10/14/audio_99320e8b3e.mp3?filename=music-box-sweet-dreams-122393.mp3',
    synthFrequency: 659.25,
  },
];

// Web Audio API Synthesizer fallback for smooth, royalty-free synthesized music
let audioCtx: AudioContext | null = null;
let synthTimer: number | null = null;
let isSynthPlaying = false;

export function playSynthMelody(trackId: string): void {
  stopSynthMelody();
  try {
    const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    audioCtx = ctx;
    isSynthPlaying = true;

    // Frequencies corresponding to romantic chords
    let scale = [261.63, 329.63, 392.0, 493.88, 523.25, 659.25, 783.99]; // C Major 7th / E minor 7th
    if (trackId === 'cherry-vows') {
      scale = [293.66, 349.23, 440.0, 523.25, 587.33, 698.46]; // D minor / F Major
    } else if (trackId === 'starry-whispers') {
      scale = [220.0, 261.63, 329.63, 392.0, 440.0, 523.25]; // A minor 7th
    } else if (trackId === 'afternoon-sunshine') {
      scale = [196.0, 246.94, 293.66, 349.23, 392.0, 493.88]; // G Major 7th
    } else if (trackId === 'eternal-promise') {
      scale = [523.25, 659.25, 783.99, 987.77, 1046.5]; // Music Box High C
    }

    let noteIndex = 0;
    const playNextNote = () => {
      if (!isSynthPlaying || !audioCtx) return;

      const freq = scale[noteIndex % scale.length];
      noteIndex = (noteIndex + 1) % scale.length;

      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      if (trackId === 'eternal-promise') {
        osc.type = 'sine';
      } else if (trackId === 'starry-whispers') {
        osc.type = 'triangle';
      } else {
        osc.type = 'sine';
      }

      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);

      gain.gain.setValueAtTime(0.01, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.12, audioCtx.currentTime + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 1.8);

      osc.connect(gain);
      gain.connect(audioCtx.destination);

      osc.start();
      osc.stop(audioCtx.currentTime + 1.8);

      // Schedule next note
      const delay = trackId === 'eternal-promise' ? 450 : 600;
      synthTimer = window.setTimeout(playNextNote, delay);
    };

    playNextNote();
  } catch (err) {
    console.warn('Web Audio synth failed:', err);
  }
}

export function stopSynthMelody(): void {
  isSynthPlaying = false;
  if (synthTimer !== null) {
    clearTimeout(synthTimer);
    synthTimer = null;
  }
  if (audioCtx) {
    try {
      audioCtx.close();
    } catch (e) {}
    audioCtx = null;
  }
}
