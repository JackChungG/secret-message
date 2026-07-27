import React, { useState, useRef } from 'react';
import { PRESET_MUSIC_TRACKS, playSynthMelody, stopSynthMelody } from '../data/music';
import { Music, Play, Pause, Upload, Mic, Disc, Volume2, Check, RefreshCw } from 'lucide-react';

interface MusicSelectorProps {
  selectedMusicId: string;
  customAudioData?: string;
  customAudioName?: string;
  onSelectMusic: (musicId: string) => void;
  onUploadCustomAudio: (dataUrl: string | undefined, filename: string | undefined) => void;
}

export const MusicSelector: React.FC<MusicSelectorProps> = ({
  selectedMusicId,
  customAudioData,
  customAudioName,
  onSelectMusic,
  onUploadCustomAudio,
}) => {
  const [isPlaying, setIsPlaying] = useState<string | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [recordTime, setRecordTime] = useState(0);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const recordIntervalRef = useRef<number | null>(null);

  // Play preview
  const handleTogglePlay = (trackId: string, src?: string) => {
    if (isPlaying === trackId) {
      // Stop
      if (audioRef.current) {
        audioRef.current.pause();
      }
      stopSynthMelody();
      setIsPlaying(null);
    } else {
      // Stop any existing sound
      if (audioRef.current) {
        audioRef.current.pause();
      }
      stopSynthMelody();

      setIsPlaying(trackId);
      onSelectMusic(trackId);

      if (src) {
        const audio = new Audio(src);
        audioRef.current = audio;
        audio.volume = 0.6;
        audio.play().catch(() => {
          // Fallback to Web Audio synth if audio network error
          playSynthMelody(trackId);
        });
        audio.onended = () => setIsPlaying(null);
      } else {
        playSynthMelody(trackId);
      }
    }
  };

  // Play custom audio preview
  const handleToggleCustomPlay = () => {
    if (!customAudioData) return;
    if (isPlaying === 'custom') {
      if (audioRef.current) audioRef.current.pause();
      setIsPlaying(null);
    } else {
      if (audioRef.current) audioRef.current.pause();
      stopSynthMelody();
      const audio = new Audio(customAudioData);
      audioRef.current = audio;
      audio.play().catch((err) => console.error(err));
      setIsPlaying('custom');
      onSelectMusic('custom');
      audio.onended = () => setIsPlaying(null);
    }
  };

  // Upload MP3/WAV file
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      alert('請選擇小於 5MB 的音訊檔案，以確保傳遞網址不致過長！');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result as string;
      onUploadCustomAudio(dataUrl, file.name);
      onSelectMusic('custom');
    };
    reader.readAsDataURL(file);
  };

  // Voice recording
  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) audioChunksRef.current.push(e.data);
      };

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        const reader = new FileReader();
        reader.onloadend = () => {
          const base64Data = reader.result as string;
          onUploadCustomAudio(base64Data, `語音密語錄音_${new Date().toLocaleTimeString('zh-TW')}.webm`);
          onSelectMusic('custom');
        };
        reader.readAsDataURL(audioBlob);

        // Stop media tracks
        stream.getTracks().forEach((track) => track.stop());
      };

      mediaRecorder.start();
      setIsRecording(true);
      setRecordTime(0);

      recordIntervalRef.current = window.setInterval(() => {
        setRecordTime((prev) => prev + 1);
      }, 1000);
    } catch (err) {
      alert('無法存取麥克風，請檢查瀏覽器權限。');
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      if (recordIntervalRef.current) {
        clearInterval(recordIntervalRef.current);
      }
    }
  };

  return (
    <div className="bg-slate-800/80 rounded-2xl p-5 border border-slate-700/60 shadow-xl backdrop-blur-sm space-y-4">
      <div className="flex items-center gap-2 mb-2">
        <div className="w-8 h-8 rounded-lg bg-rose-500/20 text-rose-400 flex items-center justify-center">
          <Music className="w-4 h-4" />
        </div>
        <div>
          <h2 className="text-lg font-bold text-slate-100">步驟三：背景音樂與語音設定</h2>
          <p className="text-xs text-slate-400">選擇浪漫抒情配樂或上傳自訂錄音檔</p>
        </div>
      </div>

      {/* Preset Tracks List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
        {PRESET_MUSIC_TRACKS.map((track) => {
          const isSelected = selectedMusicId === track.id;
          const isTrackPlaying = isPlaying === track.id;

          return (
            <div
              key={track.id}
              onClick={() => onSelectMusic(track.id)}
              className={`flex items-center justify-between p-3 rounded-xl border transition-all cursor-pointer ${
                isSelected
                  ? 'bg-rose-950/40 border-rose-500/80 ring-1 ring-rose-500/50 shadow-md'
                  : 'bg-slate-900/60 border-slate-700/70 hover:border-slate-600'
              }`}
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center transition-transform ${
                    isTrackPlaying ? 'bg-rose-500 text-white animate-spin' : 'bg-slate-800 text-rose-400'
                  }`}
                >
                  <Disc className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-sm font-semibold text-slate-100">{track.title}</span>
                    <span className="text-[10px] px-1.5 py-0.2 rounded bg-rose-500/20 text-rose-300">
                      {track.genre}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 line-clamp-1">{track.subtitle}</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleTogglePlay(track.id, track.src);
                  }}
                  className={`p-2 rounded-full transition-colors ${
                    isTrackPlaying ? 'bg-rose-500 text-white' : 'bg-slate-800 text-slate-300 hover:text-white'
                  }`}
                  title={isTrackPlaying ? '暫停試聽' : '試聽配樂'}
                >
                  {isTrackPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
                </button>
                {isSelected && (
                  <div className="w-5 h-5 rounded-full bg-rose-500 text-white flex items-center justify-center text-xs">
                    <Check className="w-3 h-3 stroke-[3]" />
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Custom Music / Voice Upload Area */}
      <div className="pt-2 border-t border-slate-700/60">
        <div className="bg-slate-900/80 rounded-xl p-3.5 border border-slate-700 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-200 flex items-center gap-1.5">
              <Volume2 className="w-4 h-4 text-rose-400" /> 自訂音樂檔案或語音密語錄音
            </span>
            {customAudioData && (
              <button
                onClick={() => {
                  onUploadCustomAudio(undefined, undefined);
                  onSelectMusic('piano-romance');
                }}
                className="text-[11px] text-rose-400 hover:underline flex items-center gap-1"
              >
                <RefreshCw className="w-3 h-3" /> 清除自訂音訊
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Upload MP3/WAV Button */}
            <label className="flex-1 min-w-[140px] flex items-center justify-center gap-2 px-3 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-600/80 rounded-lg text-xs font-medium text-slate-200 cursor-pointer transition-colors">
              <Upload className="w-4 h-4 text-rose-400" />
              <span>上傳 MP3 / WAV</span>
              <input type="file" accept="audio/*" onChange={handleFileChange} className="hidden" />
            </label>

            {/* Mic Record Button */}
            <button
              type="button"
              onClick={isRecording ? stopRecording : startRecording}
              className={`flex-1 min-w-[140px] flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                isRecording
                  ? 'bg-rose-600 text-white animate-pulse'
                  : 'bg-slate-800 hover:bg-slate-700 border border-slate-600/80 text-slate-200'
              }`}
            >
              <Mic className={`w-4 h-4 ${isRecording ? 'text-white' : 'text-rose-400'}`} />
              <span>{isRecording ? `錄音中 (${recordTime}s) - 點擊停止` : '錄製專屬語音'}</span>
            </button>
          </div>

          {/* If Custom Audio is Loaded */}
          {customAudioData && (
            <div className={`p-2.5 rounded-lg border flex items-center justify-between ${
              selectedMusicId === 'custom' ? 'bg-rose-950/40 border-rose-500' : 'bg-slate-800/80 border-slate-700'
            }`}>
              <div className="flex items-center gap-2">
                <Disc className="w-4 h-4 text-rose-400 animate-spin" />
                <span className="text-xs font-medium text-slate-200 truncate max-w-[200px]">
                  {customAudioName || '已載入自訂音訊'}
                </span>
              </div>
              <button
                type="button"
                onClick={handleToggleCustomPlay}
                className="p-1.5 rounded-full bg-rose-500 text-white hover:bg-rose-600 transition-colors"
              >
                {isPlaying === 'custom' ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 ml-0.5" />}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
