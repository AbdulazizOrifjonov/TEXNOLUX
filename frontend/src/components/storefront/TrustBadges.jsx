import React from 'react';
import { Truck, ShieldCheck, CreditCard, Percent, Headphones } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export default function TrustBadges({ embedded = false }) {
  const { t } = useLanguage();

  const badges = [
    {
      icon: Truck,
      title: t('trust.badge1Title'),
      subtitle: t('trust.badge1Desc'),
    },
    {
      icon: ShieldCheck,
      title: t('trust.badge2Title'),
      subtitle: t('trust.badge2Desc'),
    },
    {
      icon: CreditCard,
      title: t('trust.badge3Title'),
      subtitle: t('trust.badge3Desc'),
    },
    {
      icon: Percent,
      title: t('trust.badge4Title'),
      subtitle: t('trust.badge4Desc'),
    },
    {
      icon: Headphones,
      title: t('trust.badge5Title'),
      subtitle: t('trust.badge5Desc'),
    },
  ];

  const card = (
    <div className="bg-[var(--color-soft)] dark:bg-[#111827] rounded-2xl p-4 sm:p-6 lg:p-7 grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5 lg:grid-cols-5 border border-[var(--color-primary-100)] dark:border-slate-800 transition-colors duration-200">
      {badges.map((b, i) => {
        const Icon = b.icon;
        const isLast = i === badges.length - 1;
        return (
          <div key={i} className={`flex flex-col ${isLast ? 'col-span-2 md:col-span-1' : ''}`}>
            <span className="inline-grid place-items-center w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-white dark:bg-slate-800 text-[var(--color-primary-500)] dark:text-brand-400 shadow-xs border border-slate-200/50 dark:border-slate-700/60">
              <Icon className="w-5 h-5" />
            </span>
            <div className="mt-2.5 sm:mt-3 text-[13px] sm:text-[14px] font-bold text-slate-950 dark:text-white">
              {b.title}
            </div>
            <div className="text-[11px] sm:text-[12px] text-slate-500 dark:text-slate-400 mt-1 leading-snug">
              {b.subtitle}
            </div>
          </div>
        );
      })}
    </div>
  );

  if (embedded) return card;

  return (
    <section className="max-w-[1820px] mx-auto px-3 sm:px-6 lg:px-8 xl:px-10 pb-8 sm:pb-10">
      {card}
    </section>
  );
}
