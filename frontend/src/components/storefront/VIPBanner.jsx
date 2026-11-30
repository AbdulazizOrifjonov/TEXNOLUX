import React, { useState } from 'react';
import { X } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export default function VIPBanner() {
  const [visible, setVisible] = useState(true);
  const { t } = useLanguage();

  if (!visible) return null;

  return (
    <div className="relative bg-gradient-to-r from-[#240614] via-slate-950 to-[#240614] dark:from-[#18040e] dark:via-black dark:to-[#18040e] text-white dark:text-slate-200 py-1.5 border-b border-brand-500/45 dark:border-brand-500/35 transition-colors duration-200">
      <div className="max-w-[1820px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 flex items-center justify-between">
        <a
          href={import.meta.env.VITE_TELEGRAM_URL || 'https://t.me/ReferalPeople_bot'}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 text-center flex items-center justify-center gap-2 hover:opacity-95 transition-opacity"
        >
          <span className="font-extrabold bg-brand-500 border border-brand-400/50 px-2.5 py-0.5 rounded-md text-[11px] uppercase tracking-wider text-white shadow-xs">
            OSON NASIYA
          </span>
          <span className="hidden sm:inline font-semibold">
            {t('vip.text', 'Maishiy texnika, kir yuvish mashinalari, muzlatgich va konditsionerlarga qulay narxlar!')}
          </span>
          <span className="sm:hidden font-semibold">
            {t('vip.textMobile', 'OSON NASIYA — Sklad • Savdo online do‘koni!')}
          </span>
          <span className="font-extrabold text-pink-300 underline underline-offset-2 ml-1">
            {t('vip.join', 'Qo‘shilish →')}
          </span>
        </a>
        <button
          onClick={() => setVisible(false)}
          className="p-1 text-white/80 hover:text-white dark:text-slate-400 dark:hover:text-white transition-colors cursor-pointer rounded-md hover:bg-white/10 dark:hover:bg-slate-800"
          aria-label="Yopish"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
