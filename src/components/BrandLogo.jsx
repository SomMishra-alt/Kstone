import React from 'react';

const BrandLogo = ({ sizeClass = 'w-9 h-9', textSizeClass = 'text-xl md:text-2xl' }) => (
  <span className="inline-flex items-center gap-2.5">
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      fill="none"
      className={`${sizeClass} shrink-0`}
      aria-hidden="true"
    >
      <rect width="64" height="64" rx="16" fill="#0F172A" />
      <rect x="3" y="3" width="58" height="58" rx="13" stroke="#2563EB" strokeOpacity="0.4" strokeWidth="2" />
      <path
        d="M21 18V46M21 32L37 18M27.5 26.5L42 46"
        stroke="#FFFFFF"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="44" cy="20" r="4" fill="#3B82F6" />
    </svg>
    <span className={`${textSizeClass} font-bold text-slate-900 tracking-tight`}>
      K Stone Consultant
    </span>
  </span>
);

export default BrandLogo;
