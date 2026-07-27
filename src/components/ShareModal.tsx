import React, { useState, useEffect } from 'react';
import { SecretMessagePayload } from '../types';
import { buildShareableUrl, generateQRCodeDataUrl } from '../utils/encoder';
import {
  Share2,
  Copy,
  Check,
  Download,
  Eye,
  X,
  QrCode,
  Sparkles,
  Lock,
} from 'lucide-react';

interface ShareModalProps {
  payload: SecretMessagePayload;
  isOpen: boolean;
  onClose: () => void;
  onTestReceiverView: () => void;
}

export const ShareModal: React.FC<ShareModalProps> = ({
  payload,
  isOpen,
  onClose,
  onTestReceiverView,
}) => {
  const [copied, setCopied] = useState(false);
  const [qrCodeDataUrl, setQrCodeDataUrl] = useState<string>('');
  const [shareUrl, setShareUrl] = useState<string>('');

  useEffect(() => {
    if (isOpen) {
      const url = buildShareableUrl(payload);
      setShareUrl(url);
      generateQRCodeDataUrl(url).then((data) => setQrCodeDataUrl(data));
    }
  }, [isOpen, payload]);

  if (!isOpen) return null;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleDownloadQR = () => {
    if (!qrCodeDataUrl) return;
    const a = document.createElement('a');
    a.href = qrCodeDataUrl;
    a.download = `密語傳情_QRCode_${payload.letter.recipient || 'SecretMessage'}.png`;
    a.click();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
      <div className="bg-slate-900 border border-slate-700 rounded-3xl max-w-lg w-full p-6 shadow-2xl relative text-slate-100 space-y-5 my-auto">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white p-2 rounded-full hover:bg-slate-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="text-center space-y-1">
          <div className="w-12 h-12 rounded-2xl bg-rose-500/20 text-rose-400 flex items-center justify-center mx-auto mb-2 border border-rose-500/30 shadow-lg shadow-rose-950/50">
            <Share2 className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-bold text-slate-100">密語專屬分享網址與 QRCode</h2>
          <p className="text-xs text-slate-400">已加密封裝您的密語心意與聲音配樂，隨時可分享給接收者</p>
        </div>

        {/* QR Code Container */}
        <div className="bg-white p-4 rounded-2xl w-56 h-56 mx-auto flex flex-col items-center justify-center shadow-lg border border-rose-200 relative group">
          {qrCodeDataUrl ? (
            <img src={qrCodeDataUrl} alt="Secret Message QR Code" className="w-full h-full object-contain" />
          ) : (
            <div className="flex items-center gap-2 text-slate-500 text-xs">
              <QrCode className="w-5 h-5 animate-spin" /> 生成 QRCode 中...
            </div>
          )}
        </div>

        {/* Share Link Input & Copy */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-300 flex items-center justify-between">
            <span>專屬存取網址 (可直接點擊複製):</span>
            {payload.passwordHash && (
              <span className="text-[11px] text-rose-400 flex items-center gap-1 font-normal">
                <Lock className="w-3 h-3" /> 已加密保護
              </span>
            )}
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              readOnly
              value={shareUrl}
              className="flex-1 bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-300 font-mono focus:outline-none select-all truncate"
            />
            <button
              onClick={handleCopyLink}
              className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
                copied
                  ? 'bg-emerald-600 text-white shadow-md'
                  : 'bg-rose-500 hover:bg-rose-600 text-white shadow-md shadow-rose-500/30'
              }`}
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? '已複製！' : '複製網址'}</span>
            </button>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-3 pt-2">
          <button
            onClick={handleDownloadQR}
            className="flex items-center justify-center gap-2 px-4 py-2.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-xs font-medium rounded-xl transition-colors"
          >
            <Download className="w-4 h-4 text-rose-400" />
            <span>下載 QRCode 圖檔</span>
          </button>

          <button
            onClick={() => {
              onClose();
              onTestReceiverView();
            }}
            className="flex items-center justify-center gap-2 px-4 py-2.5 bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white text-xs font-bold rounded-xl shadow-md shadow-rose-500/20 transition-all"
          >
            <Eye className="w-4 h-4" />
            <span>解鎖頁預覽測試</span>
          </button>
        </div>

        {/* Link Invariance & Security Note */}
        <div className="text-[11px] text-slate-400 bg-slate-800/60 p-3 rounded-xl border border-slate-700/50 space-y-1">
          <div className="font-semibold text-slate-300 flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" /> 動態更新與網址規格：
          </div>
          <p>
            所有資料均包含於網址 Hash 參數中。若重新編輯訊息或密碼，生成的鏈結範式保持一致，無須依賴後端即可直接跨裝置存取！
          </p>
        </div>
      </div>
    </div>
  );
};
