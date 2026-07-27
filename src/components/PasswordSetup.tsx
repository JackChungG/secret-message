import React, { useState } from 'react';
import { Lock, Eye, EyeOff, KeyRound, HelpCircle, ShieldCheck, Sparkles } from 'lucide-react';

interface PasswordSetupProps {
  password: string;
  hint: string;
  unlockIcon: string;
  onChangePassword: (password: string) => void;
  onChangeHint: (hint: string) => void;
  onChangeUnlockIcon: (icon: string) => void;
}

const UNLOCK_ICON_OPTIONS = [
  '❤️', '🌹', '✨', '🎉', '🌸', '💌', '🎁', '🕊️', '🍀', '👑', '⭐', '🔑', '💍', '🎈', '🧸', '💖'
];

export const PasswordSetup: React.FC<PasswordSetupProps> = ({
  password,
  hint,
  unlockIcon,
  onChangePassword,
  onChangeHint,
  onChangeUnlockIcon,
}) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="bg-slate-800/80 rounded-2xl p-5 border border-slate-700/60 shadow-xl backdrop-blur-sm space-y-4">
      <div className="flex items-center gap-2 mb-2">
        <div className="w-8 h-8 rounded-lg bg-rose-500/20 text-rose-400 flex items-center justify-center">
          <Lock className="w-4 h-4" />
        </div>
        <div>
          <h2 className="text-lg font-bold text-slate-100">步驟四：安全密碼與解鎖慶祝圖示設定</h2>
          <p className="text-xs text-slate-400">只有輸入正確密碼的接收者才能解鎖並查看內容</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Password Field */}
        <div>
          <label className="text-xs font-semibold text-slate-300 mb-1 flex items-center gap-1.5">
            <KeyRound className="w-3.5 h-3.5 text-rose-400" /> 設定解鎖密碼 <span className="text-rose-400">*</span>
          </label>
          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => onChangePassword(e.target.value)}
              placeholder="請輸入解鎖密碼 (例如：5201314 或 0520)"
              className="w-full bg-slate-900/90 border border-slate-700 rounded-xl px-3.5 py-2.5 pr-10 text-sm text-slate-100 focus:outline-none focus:border-rose-500 transition-colors"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
          {!password && (
            <p className="text-[11px] text-amber-400/90 mt-1">
              ⚠️ 未設定密碼時，接收者將可直接點擊解鎖。
            </p>
          )}
        </div>

        {/* Password Hint Field */}
        <div>
          <label className="text-xs font-semibold text-slate-300 mb-1 flex items-center gap-1.5">
            <HelpCircle className="w-3.5 h-3.5 text-rose-400" /> 密碼提示 (選填)
          </label>
          <input
            type="text"
            value={hint}
            onChange={(e) => onChangeHint(e.target.value)}
            placeholder="例如：我們第一次看電影的年份 / 我的暱稱"
            className="w-full bg-slate-900/90 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-rose-500 transition-colors"
          />
          <p className="text-[11px] text-slate-400 mt-1">會在解鎖頁面提示接收者。</p>
        </div>
      </div>

      {/* Custom Unlock Celebration Icon Selector */}
      <div className="pt-2 border-t border-slate-700/60">
        <label className="text-xs font-semibold text-slate-300 mb-2 flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-amber-400" /> 解鎖成功慶祝圖示 (自行選取或自訂表情符號)
        </label>
        
        <div className="flex flex-wrap items-center gap-2 mb-3">
          {UNLOCK_ICON_OPTIONS.map((icon) => {
            const isSelected = unlockIcon === icon;
            return (
              <button
                type="button"
                key={icon}
                onClick={() => onChangeUnlockIcon(icon)}
                className={`w-9 h-9 rounded-xl text-lg flex items-center justify-center transition-all ${
                  isSelected
                    ? 'bg-rose-500 text-white scale-110 shadow-lg shadow-rose-500/40 ring-2 ring-white/60'
                    : 'bg-slate-900/80 hover:bg-slate-700 border border-slate-700 text-slate-200'
                }`}
              >
                {icon}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 bg-slate-900/60 p-2.5 rounded-xl border border-slate-700/80">
          <span className="text-xs text-slate-400 shrink-0">自訂圖示/文字:</span>
          <input
            type="text"
            value={unlockIcon}
            onChange={(e) => onChangeUnlockIcon(e.target.value)}
            placeholder="請輸入自訂符號，例如：✨、🌸、👑"
            className="flex-1 bg-slate-800 border border-slate-700 rounded-lg px-3 py-1.5 text-sm text-slate-100 focus:outline-none focus:border-rose-500 transition-colors"
          />
          <div className="text-xl px-2 py-0.5 bg-slate-800 border border-slate-700 rounded-lg shrink-0">
            {unlockIcon || '❤️'}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 p-3 rounded-xl bg-rose-950/30 border border-rose-900/40 text-xs text-rose-200">
        <ShieldCheck className="w-4 h-4 text-rose-400 shrink-0" />
        <span>此密語設定會經由加密運算封裝在專屬 URL 中，即使修改內容亦能生成最新鏈結。</span>
      </div>
    </div>
  );
};
