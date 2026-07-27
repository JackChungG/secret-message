import React, { useState, useEffect } from 'react';
import {
  ThemeId,
  LetterContent,
  SecretMessagePayload,
  AppMode,
} from './types';
import { THEME_OPTIONS } from './data/themes';
import { hashPassword, decodePayload, encodePayload, buildShareableUrl } from './utils/encoder';
import { Header } from './components/Header';
import { ThemeSelector } from './components/ThemeSelector';
import { RichTextEditor } from './components/RichTextEditor';
import { MusicSelector } from './components/MusicSelector';
import { PasswordSetup } from './components/PasswordSetup';
import { LetterCard } from './components/LetterCard';
import { ShareModal } from './components/ShareModal';
import { RecipientLockView } from './components/RecipientLockView';
import { HistoryDrawer } from './components/HistoryDrawer';
import { Sparkles, Share2, Eye, Heart, Lock, RefreshCw, Send } from 'lucide-react';

const LOCAL_STORAGE_KEY = 'secret_message_history_v1';

export default function App() {
  const [mode, setMode] = useState<AppMode>('editor');

  // Payload creation state
  const [currentId, setCurrentId] = useState<string>(() => 'msg_' + Date.now());
  const [selectedThemeId, setSelectedThemeId] = useState<ThemeId>('warm-cream');
  const [letter, setLetter] = useState<LetterContent>({
    recipient: '致 最親愛的 Ruby',
    title: '藏在時光裡的秘密',
    body: '遇見你是我生命中最美麗的意外。\n無論時光如何流轉，這份默默守護的心意永遠不變。\n\n願我們的每一天，都如晴空般明朗、如微風般溫柔。',
    sender: '永遠愛你的 Alex',
    date: '2026.07.27',
    fontFamily: "'Noto Serif TC', serif",
    fontSize: 18,
    textColor: '#881337',
    alignment: 'left',
    isBold: false,
    isItalic: false,
    isUnderline: false,
    stickers: ['🌹', '✨'],
  });
  const [selectedMusicId, setSelectedMusicId] = useState<string>('piano-romance');
  const [customAudioData, setCustomAudioData] = useState<string | undefined>();
  const [customAudioName, setCustomAudioName] = useState<string | undefined>();
  const [password, setPassword] = useState<string>('5201314');
  const [hint, setHint] = useState<string>('我們的幸運密碼');
  const [unlockIcon, setUnlockIcon] = useState<string>('❤️');

  // Modal & Recipient state
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [recipientPayload, setRecipientPayload] = useState<SecretMessagePayload | null>(null);

  // Saved history in LocalStorage
  const [historyList, setHistoryList] = useState<SecretMessagePayload[]>(() => {
    try {
      const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  // URL Hash Auto Detection for Recipient Mode
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash && (hash.includes('msg=') || hash.includes('letter='))) {
        const decoded = decodePayload(hash);
        if (decoded) {
          setRecipientPayload(decoded);
          setMode('recipient');
        }
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Save history to localStorage whenever updated
  const saveToHistory = (payload: SecretMessagePayload) => {
    const updated = [payload, ...historyList.filter((item) => item.id !== payload.id)];
    setHistoryList(updated);
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
    } catch (err) {
      console.warn('LocalStorage save failed:', err);
    }
  };

  const deleteFromHistory = (id: string) => {
    const updated = historyList.filter((item) => item.id !== id);
    setHistoryList(updated);
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
    } catch (err) {}
  };

  // Build current payload object
  const getCurrentPayload = (): SecretMessagePayload => {
    return {
      id: currentId,
      themeId: selectedThemeId,
      letter,
      musicId: selectedMusicId,
      customAudioData,
      customAudioName,
      passwordHash: hashPassword(password),
      hint,
      unlockIcon: unlockIcon || '❤️',
      createdAt: Date.now(),
    };
  };

  // Generate and Open Share Modal
  const handleGenerateShareLink = () => {
    const payload = getCurrentPayload();
    saveToHistory(payload);
    setIsShareModalOpen(true);
  };

  // Test Receiver View
  const handleTestReceiverView = () => {
    const payload = getCurrentPayload();
    setRecipientPayload(payload);
    setMode('recipient');
  };

  // Re-edit selected payload from history
  const handleSelectLetterToEdit = (payload: SecretMessagePayload) => {
    setCurrentId(payload.id);
    setSelectedThemeId(payload.themeId || 'warm-cream');
    setLetter(payload.letter);
    setSelectedMusicId(payload.musicId || 'piano-romance');
    setCustomAudioData(payload.customAudioData);
    setCustomAudioName(payload.customAudioName);
    setPassword('');
    setHint(payload.hint || '');
    setUnlockIcon(payload.unlockIcon || '❤️');
    setMode('editor');
  };

  // Create new blank letter
  const handleCreateNew = () => {
    setCurrentId('msg_' + Date.now());
    setSelectedThemeId('warm-cream');
    setLetter({
      recipient: '致 最親愛的你',
      title: '寫給你的真心話',
      body: '請在此輸入您想表達的心意...',
      sender: '寄件人',
      date: new Date().toLocaleDateString('zh-TW'),
      fontFamily: "'Noto Serif TC', serif",
      fontSize: 18,
      textColor: '#881337',
      alignment: 'left',
      isBold: false,
      isItalic: false,
      isUnderline: false,
      stickers: ['🌹'],
    });
    setSelectedMusicId('piano-romance');
    setCustomAudioData(undefined);
    setCustomAudioName(undefined);
    setPassword('');
    setHint('');
    setUnlockIcon('❤️');
    window.location.hash = '';
    setMode('editor');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-rose-500 selection:text-white">
      {/* Navigation Header */}
      <Header mode={mode} setMode={setMode} savedCount={historyList.length} />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6">
        {mode === 'recipient' && recipientPayload ? (
          /* RECIPIENT UNLOCK VIEW MODE */
          <RecipientLockView payload={recipientPayload} onCreateNew={handleCreateNew} />
        ) : mode === 'history' ? (
          /* HISTORY LIST DRAWER MODE */
          <HistoryDrawer
            historyList={historyList}
            onSelectLetterToEdit={handleSelectLetterToEdit}
            onDeleteLetter={deleteFromHistory}
            onCreateNew={handleCreateNew}
          />
        ) : (
          /* EDITOR / WORKBENCH MODE */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left Column: Interactive Wizard Steps (7 cols on lg) */}
            <div className="lg:col-span-7 space-y-6">
              {/* Step 1: Background Themes */}
              <ThemeSelector
                selectedThemeId={selectedThemeId}
                onSelectTheme={(id) => setSelectedThemeId(id)}
              />

              {/* Step 2: Rich Text Editor & Letter Info */}
              <RichTextEditor
                letter={letter}
                onChange={(updated) => setLetter((prev) => ({ ...prev, ...updated }))}
              />

              {/* Step 3: Background Music Settings */}
              <MusicSelector
                selectedMusicId={selectedMusicId}
                customAudioData={customAudioData}
                customAudioName={customAudioName}
                onSelectMusic={(id) => setSelectedMusicId(id)}
                onUploadCustomAudio={(data, name) => {
                  setCustomAudioData(data);
                  setCustomAudioName(name);
                }}
              />

              {/* Step 4: Password & Security Setup */}
              <PasswordSetup
                password={password}
                hint={hint}
                unlockIcon={unlockIcon}
                onChangePassword={(p) => setPassword(p)}
                onChangeHint={(h) => setHint(h)}
                onChangeUnlockIcon={(icon) => setUnlockIcon(icon)}
              />

              {/* Action Buttons */}
              <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-xl">
                <button
                  type="button"
                  onClick={handleTestReceiverView}
                  className="w-full sm:w-auto px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-xs font-bold flex items-center justify-center gap-2 transition-colors"
                >
                  <Eye className="w-4 h-4 text-rose-400" />
                  <span>預覽解鎖頁 (Test Receiver)</span>
                </button>

                <button
                  type="button"
                  onClick={handleGenerateShareLink}
                  className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-gradient-to-r from-rose-500 via-pink-500 to-rose-600 hover:from-rose-600 hover:to-pink-600 text-white text-sm font-bold shadow-lg shadow-rose-500/30 flex items-center justify-center gap-2 transition-all transform active:scale-95"
                >
                  <Share2 className="w-4 h-4" />
                  <span>產生專屬密語連結與 QRCode</span>
                </button>
              </div>
            </div>

            {/* Right Column: Live Letter Envelope Preview (5 cols on lg) */}
            <div className="lg:col-span-5 sticky top-20 space-y-3">
              <div className="flex items-center justify-between text-xs text-slate-400 px-1">
                <span className="font-semibold text-rose-300 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4" /> 即時書信卡片視覺預覽
                </span>
                <span className="text-[11px] bg-rose-500/10 text-rose-400 border border-rose-500/20 px-2 py-0.5 rounded-full">
                  WYSIWYG Live
                </span>
              </div>

              {/* Render Letter Card */}
              <LetterCard themeId={selectedThemeId} letter={letter} />
            </div>
          </div>
        )}
      </main>

      {/* Share & QRCode Modal */}
      <ShareModal
        payload={getCurrentPayload()}
        isOpen={isShareModalOpen}
        onClose={() => setIsShareModalOpen(false)}
        onTestReceiverView={handleTestReceiverView}
      />
    </div>
  );
}
