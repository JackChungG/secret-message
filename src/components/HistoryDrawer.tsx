import React, { useState } from 'react';
import { SecretMessagePayload } from '../types';
import { buildShareableUrl } from '../utils/encoder';
import {
  History,
  Trash2,
  Copy,
  Check,
  Edit3,
  Lock,
  Calendar,
  ExternalLink,
  Heart,
  PlusCircle,
} from 'lucide-react';

interface HistoryDrawerProps {
  historyList: SecretMessagePayload[];
  onSelectLetterToEdit: (payload: SecretMessagePayload) => void;
  onDeleteLetter: (id: string) => void;
  onCreateNew: () => void;
}

export const HistoryDrawer: React.FC<HistoryDrawerProps> = ({
  historyList,
  onSelectLetterToEdit,
  onDeleteLetter,
  onCreateNew,
}) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopyLink = (payload: SecretMessagePayload) => {
    const url = buildShareableUrl(payload);
    navigator.clipboard.writeText(url);
    setCopiedId(payload.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="max-w-4xl mx-auto py-6 px-4 space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-rose-500/20 text-rose-400 flex items-center justify-center border border-rose-500/30">
            <History className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-100">已建立的密語歷史紀錄</h2>
            <p className="text-xs text-slate-400">儲存於本機瀏覽器，可隨時重新編輯或複製分享鏈結</p>
          </div>
        </div>

        <button
          onClick={onCreateNew}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-rose-500 hover:bg-rose-600 text-white text-xs font-bold transition-all shadow-md shadow-rose-500/20"
        >
          <PlusCircle className="w-4 h-4" />
          <span>撰寫新密語</span>
        </button>
      </div>

      {historyList.length === 0 ? (
        <div className="bg-slate-800/60 border border-slate-700/80 rounded-3xl p-12 text-center text-slate-400 space-y-4">
          <Heart className="w-12 h-12 text-rose-500/40 mx-auto animate-pulse" />
          <p className="text-sm font-medium">您尚未建立任何密語心意卡片。</p>
          <button
            onClick={onCreateNew}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-rose-500 hover:bg-rose-600 text-white text-xs font-bold transition-all"
          >
            <PlusCircle className="w-4 h-4" />
            <span>開始撰寫第一封密語</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {historyList.map((payload) => {
            const isCopied = copiedId === payload.id;
            const dateStr = payload.createdAt
              ? new Date(payload.createdAt).toLocaleDateString('zh-TW', {
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                })
              : '未知時間';

            return (
              <div
                key={payload.id}
                className="bg-slate-800/80 border border-slate-700/80 rounded-2xl p-5 hover:border-slate-600 transition-all space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-rose-400 bg-rose-500/10 border border-rose-500/20 px-2.5 py-0.5 rounded-full">
                      To: {payload.letter.recipient || '無名氏'}
                    </span>
                    <span className="text-[11px] text-slate-400 flex items-center gap-1">
                      <Calendar className="w-3 h-3" /> {dateStr}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-slate-100 truncate">
                    {payload.letter.title || '密語傳情心意信件'}
                  </h3>

                  <p className="text-xs text-slate-300 line-clamp-2 bg-slate-900/60 p-2.5 rounded-xl border border-slate-800 font-serif">
                    {payload.letter.body || '（無內文）'}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-slate-700/60">
                  <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
                    {payload.passwordHash ? (
                      <span className="flex items-center gap-1 text-emerald-400">
                        <Lock className="w-3 h-3" /> 已加密
                      </span>
                    ) : (
                      <span className="text-slate-500">公開可讀</span>
                    )}
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => handleCopyLink(payload)}
                      className="p-2 rounded-lg bg-slate-700 hover:bg-slate-600 text-slate-200 transition-colors text-xs flex items-center gap-1"
                      title="複製分享鏈結"
                    >
                      {isCopied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>

                    <button
                      onClick={() => onSelectLetterToEdit(payload)}
                      className="p-2 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 transition-colors text-xs flex items-center gap-1"
                      title="重新編輯訊息"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>

                    <button
                      onClick={() => onDeleteLetter(payload.id)}
                      className="p-2 rounded-lg bg-slate-700 hover:bg-rose-950 text-slate-400 hover:text-rose-400 transition-colors text-xs"
                      title="刪除紀錄"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
