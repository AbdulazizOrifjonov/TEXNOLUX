import React from 'react';

export default function BrandLogo({ size = 'md', showTagline = false, darkSurface = false }) {
  const heightClass =
    size === 'lg'
      ? 'h-14 sm:h-16 max-w-[260px] sm:max-w-[300px]'
      : size === 'sm'
      ? 'h-7 sm:h-8 max-w-[124px] xs:max-w-[144px] sm:max-w-[160px]'
      : 'h-8 sm:h-9 md:h-10 max-w-[155px] sm:max-w-[195px]';

  return (
    <div className="inline-flex items-center shrink-0 select-none" title="OSON NASIYA — Sklad • Savdo">
      {darkSurface ? (
        <img
          src="/oson-nasiya-logo-dark.png?v=3"
          alt="OSON NASIYA — Sklad Savdo"
          className={`${heightClass} w-auto object-contain transition-opacity duration-200`}
        />
      ) : (
        <>
          <img
            src="/oson-nasiya-logo.png?v=3"
            alt="OSON NASIYA — Sklad Savdo"
            className={`${heightClass} w-auto object-contain block dark:hidden transition-opacity duration-200`}
          />
          <img
            src="/oson-nasiya-logo-dark.png?v=3"
            alt="OSON NASIYA — Sklad Savdo"
            className={`${heightClass} w-auto object-contain hidden dark:block transition-opacity duration-200`}
          />
        </>
      )}
    </div>
  );
}
