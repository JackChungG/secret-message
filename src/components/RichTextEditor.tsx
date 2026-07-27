import React from 'react';
import { LetterContent } from '../types';
import {
  Type,
  Bold,
  Italic,
  Underline,
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignJustify,
  Smile,
  Heart,
  Calendar,
  User,
  PenTool,
} from 'lucide-react';

interface RichTextEditorProps {
  letter: LetterContent;
  onChange: (updated: Partial<LetterContent>) => void;
}

const FONT_FAMILIES = [
  { id: "'Noto Serif TC', serif", name: '典雅宋體' },
  { id: "'Zen Maru Gothic', sans-serif", name: '溫潤圓體' },
  { id: "'Noto Sans TC', sans-serif", name: '現代黑體' },
  { id: "'Dancing Script', cursive", name: '浪漫手寫 (Dancing)' },
  { id: "'Caveat', cursive", name: '手札風 (Caveat)' },
  { id: "'Ma Shan Zheng', cursive", name: '復古楷書' },
];

const PRESET_COLORS = [
  { hex: '#881337', name: '深玫紅' },
  { hex: '#1e1b4b', name: '夜空藍' },
  { hex: '#451a03', name: '古銅棕' },
  { hex: '#581c87', name: '優雅紫' },
  { hex: '#1c1917', name: '沉靜灰' },
  { hex: '#c2410c', name: '暖橘紅' },
  { hex: '#065f46', name: '深松綠' },
];

const ROMANTIC_EMOJIS = [
  '🌹', '💌', '✨', '🌸', '🕊️', '💖', '🌙', '🎀', '🕯️', '💍', '📜', '💐', '🧁', '🧸', '⭐', '🎈', '🍫'
];

export const RichTextEditor: React.FC<RichTextEditorProps> = ({ letter, onChange }) => {
  const addEmojiToBody = (emoji: string) => {
    onChange({ body: letter.body + emoji });
  };

  const toggleSticker = (emoji: string) => {
    const current = letter.stickers || [];
    if (current.includes(emoji)) {
      onChange({ stickers: current.filter((s) => s !== emoji) });
    } else {
      if (current.length < 5) {
        onChange({ stickers: [...current, emoji] });
      }
    }
  };

  return (
    <div className="bg-slate-800/80 rounded-2xl p-5 border border-slate-700/60 shadow-xl backdrop-blur-sm space-y-5">
      {/* Title Header */}
      <div className="flex items-center gap-2 pb-3 border-b border-slate-700/60">
        <div className="w-8 h-8 rounded-lg bg-rose-500/20 text-rose-400 flex items-center justify-center">
          <PenTool className="w-4 h-4" />
        </div>
        <div>
          <h2 className="text-lg font-bold text-slate-100">步驟二：撰寫密語與排版設計</h2>
          <p className="text-xs text-slate-400">富文本編輯器與浪漫信件結構設定</p>
        </div>
      </div>

      {/* Basic Letter Info (To, Title, From, Date) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="text-xs font-semibold text-slate-300 mb-1 flex items-center gap-1">
            <User className="w-3.5 h-3.5 text-rose-400" /> 收件人暱稱 (To)
          </label>
          <input
            type="text"
            value={letter.recipient}
            onChange={(e) => onChange({ recipient: e.target.value })}
            placeholder="例如：致 最親愛的 Ruby"
            className="w-full bg-slate-900/80 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-rose-500 transition-colors"
          />
        </div>

        <div>
          <label className="text-xs font-semibold text-slate-300 mb-1 flex items-center gap-1">
            <Heart className="w-3.5 h-3.5 text-rose-400" /> 信件標題
          </label>
          <input
            type="text"
            value={letter.title}
            onChange={(e) => onChange({ title: e.target.value })}
            placeholder="例如：藏在時光裡的秘密"
            className="w-full bg-slate-900/80 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-rose-500 transition-colors"
          />
        </div>

        <div>
          <label className="text-xs font-semibold text-slate-300 mb-1 flex items-center gap-1">
            <User className="w-3.5 h-3.5 text-rose-400" /> 寄件人署名 (From)
          </label>
          <input
            type="text"
            value={letter.sender}
            onChange={(e) => onChange({ sender: e.target.value })}
            placeholder="例如：永遠愛你的 Alex"
            className="w-full bg-slate-900/80 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-rose-500 transition-colors"
          />
        </div>

        <div>
          <label className="text-xs font-semibold text-slate-300 mb-1 flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5 text-rose-400" /> 落款日期
          </label>
          <input
            type="text"
            value={letter.date}
            onChange={(e) => onChange({ date: e.target.value })}
            placeholder="例如：2026.07.27 或 我們的紀念日"
            className="w-full bg-slate-900/80 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-rose-500 transition-colors"
          />
        </div>
      </div>

      {/* Formatting Toolbar */}
      <div className="bg-slate-900/90 rounded-xl p-3 border border-slate-700/80 space-y-3">
        <div className="flex flex-wrap items-center gap-2 pb-2 border-b border-slate-800">
          {/* Font Family */}
          <div className="flex items-center gap-1 bg-slate-800 px-2 py-1 rounded-lg border border-slate-700">
            <Type className="w-3.5 h-3.5 text-slate-400" />
            <select
              value={letter.fontFamily}
              onChange={(e) => onChange({ fontFamily: e.target.value })}
              className="bg-transparent text-xs text-slate-200 font-medium focus:outline-none cursor-pointer"
            >
              {FONT_FAMILIES.map((font) => (
                <option key={font.id} value={font.id} className="bg-slate-900 text-slate-100">
                  {font.name}
                </option>
              ))}
            </select>
          </div>

          {/* Font Size */}
          <div className="flex items-center gap-1 bg-slate-800 px-2 py-1 rounded-lg border border-slate-700">
            <span className="text-xs text-slate-400">字型:</span>
            <input
              type="range"
              min="14"
              max="28"
              step="1"
              value={letter.fontSize}
              onChange={(e) => onChange({ fontSize: Number(e.target.value) })}
              className="w-16 accent-rose-500 cursor-pointer"
            />
            <span className="text-xs text-rose-300 font-semibold w-7">{letter.fontSize}px</span>
          </div>

          {/* Bold, Italic, Underline */}
          <div className="flex items-center gap-0.5 bg-slate-800 p-0.5 rounded-lg border border-slate-700">
            <button
              onClick={() => onChange({ isBold: !letter.isBold })}
              title="粗體"
              className={`p-1.5 rounded hover:bg-slate-700 text-xs transition-colors ${
                letter.isBold ? 'bg-rose-500/30 text-rose-300 font-bold' : 'text-slate-300'
              }`}
            >
              <Bold className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => onChange({ isItalic: !letter.isItalic })}
              title="斜體"
              className={`p-1.5 rounded hover:bg-slate-700 text-xs transition-colors ${
                letter.isItalic ? 'bg-rose-500/30 text-rose-300 font-bold' : 'text-slate-300'
              }`}
            >
              <Italic className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => onChange({ isUnderline: !letter.isUnderline })}
              title="底線"
              className={`p-1.5 rounded hover:bg-slate-700 text-xs transition-colors ${
                letter.isUnderline ? 'bg-rose-500/30 text-rose-300 font-bold' : 'text-slate-300'
              }`}
            >
              <Underline className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Alignment */}
          <div className="flex items-center gap-0.5 bg-slate-800 p-0.5 rounded-lg border border-slate-700">
            {(['left', 'center', 'right', 'justify'] as const).map((align) => {
              const IconComponent =
                align === 'left'
                  ? AlignLeft
                  : align === 'center'
                  ? AlignCenter
                  : align === 'right'
                  ? AlignRight
                  : AlignJustify;
              return (
                <button
                  key={align}
                  onClick={() => onChange({ alignment: align })}
                  className={`p-1.5 rounded hover:bg-slate-700 transition-colors ${
                    letter.alignment === align ? 'bg-rose-500/30 text-rose-300' : 'text-slate-300'
                  }`}
                >
                  <IconComponent className="w-3.5 h-3.5" />
                </button>
              );
            })}
          </div>

          {/* Color Picker */}
          <div className="flex items-center gap-1.5 bg-slate-800 px-2 py-1 rounded-lg border border-slate-700">
            <span className="text-xs text-slate-400">顏色:</span>
            <div className="flex items-center gap-1">
              {PRESET_COLORS.map((c) => (
                <button
                  key={c.hex}
                  onClick={() => onChange({ textColor: c.hex })}
                  style={{ backgroundColor: c.hex }}
                  title={c.name}
                  className={`w-4 h-4 rounded-full border ${
                    letter.textColor === c.hex ? 'ring-2 ring-rose-400 border-white scale-110' : 'border-transparent'
                  }`}
                />
              ))}
              <input
                type="color"
                value={letter.textColor}
                onChange={(e) => onChange({ textColor: e.target.value })}
                className="w-5 h-5 rounded cursor-pointer bg-transparent border-0"
                title="自訂顏色"
              />
            </div>
          </div>
        </div>

        {/* Emojis & Stamp Stickers toolbar */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs text-slate-400 no-scrollbar">
          <span className="shrink-0 flex items-center gap-1 text-rose-300 font-medium">
            <Smile className="w-3.5 h-3.5" /> 快捷浪漫貼圖:
          </span>
          {ROMANTIC_EMOJIS.map((emoji) => (
            <button
              key={emoji}
              onClick={() => addEmojiToBody(emoji)}
              className="px-1.5 py-0.5 rounded hover:bg-slate-800 text-sm transition-transform hover:scale-125"
              title="插入信件"
            >
              {emoji}
            </button>
          ))}
        </div>
      </div>

      {/* Main Secret Message TextArea */}
      <div>
        <label className="text-xs font-semibold text-slate-300 mb-1 flex items-center justify-between">
          <span>密語內文 (支持多段落、詩詞與傾訴)</span>
          <span className="text-slate-500 text-[11px]">{letter.body.length} 字</span>
        </label>
        <textarea
          rows={6}
          value={letter.body}
          onChange={(e) => onChange({ body: e.target.value })}
          placeholder="在此輸入您想傳遞給對方的真摯心意或隱密話語..."
          className="w-full bg-slate-900/90 border border-slate-700 rounded-xl p-3.5 text-slate-100 focus:outline-none focus:border-rose-500 transition-all font-sans leading-relaxed text-sm resize-y"
        />
      </div>

      {/* Letter Stamps/Stickers Corner Selection */}
      <div className="bg-slate-900/60 rounded-xl p-3 border border-slate-800">
        <span className="text-xs font-medium text-slate-300 block mb-2">
          選擇邊角浪漫印記貼紙 (最多 5 個，會浮動於信封邊角):
        </span>
        <div className="flex flex-wrap gap-2">
          {ROMANTIC_EMOJIS.map((emoji) => {
            const isSelected = letter.stickers?.includes(emoji);
            return (
              <button
                key={emoji}
                onClick={() => toggleSticker(emoji)}
                className={`px-2.5 py-1 rounded-full text-base transition-all ${
                  isSelected
                    ? 'bg-rose-500/30 border border-rose-400 text-white scale-110 shadow-sm'
                    : 'bg-slate-800 border border-slate-700/60 text-slate-400 opacity-70 hover:opacity-100'
                }`}
              >
                {emoji}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
