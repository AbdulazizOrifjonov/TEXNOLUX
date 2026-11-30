import React, { useState, useEffect } from 'react';

export default function AppSplashScreen() {
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const timer1 = setTimeout(() => {
      setFading(true);
    }, 550);

    const timer2 = setTimeout(() => {
      setVisible(false);
    }, 900);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`fixed inset-0 z-[99999] bg-white dark:bg-[#0a0a0c] flex flex-col items-center justify-center transition-opacity duration-350 ease-out select-none pointer-events-none ${
        fading ? 'opacity-0' : 'opacity-100'
      }`}
      aria-hidden="true"
    >
      <div className="flex flex-col items-center px-6">
        <div className="relative flex items-center justify-center">
          <div className="absolute -inset-4 rounded-full bg-[#e80158]/10 dark:bg-pink-500/15 blur-xl animate-pulse" />
          <img
            src="/oson-nasiya-logo.png?v=3"
            alt="OSON NASIYA"
            className="relative h-14 sm:h-16 w-auto max-w-[82vw] object-contain block dark:hidden animate-pulse"
          />
          <img
            src="/oson-nasiya-logo-dark.png?v=3"
            alt="OSON NASIYA"
            className="relative h-14 sm:h-16 w-auto max-w-[82vw] object-contain hidden dark:block animate-pulse"
          />
        </div>

        <div className="w-32 h-1 bg-pink-100 dark:bg-slate-800 rounded-full overflow-hidden mt-6">
          <div className="w-1/2 h-full bg-[#e80158] dark:bg-pink-400 rounded-full animate-[wyueBar_1.2s_ease-in-out_infinite_alternate]" />
        </div>
      </div>
    </div>
  );
}
