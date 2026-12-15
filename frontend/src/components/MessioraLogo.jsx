import React from 'react';
import messioraLogo from '../assets/MESSIORA.webp';

const SIZE_CONFIG = {
  nav: {
    // 1:1 source image; M mark occupies top ~70% of height
    box: 'w-10 h-7 sm:w-12 sm:h-[34px]',
    img: 'w-10 h-10 sm:w-12 sm:h-12',
    title: 'text-base sm:text-lg',
    subtitle: 'text-[9px] sm:text-[10px]',
    gap: 'gap-2.5 sm:gap-3',
  },
  footer: {
    box: 'w-14 h-10',
    img: 'w-14 h-14',
    title: 'text-xl',
    subtitle: 'text-[11px]',
    gap: 'gap-3.5',
  },
};

const MessioraLogo = ({ variant = 'nav', className = '' }) => {
  const cfg = SIZE_CONFIG[variant] || SIZE_CONFIG.nav;

  return (
    <div className={`inline-flex items-center ${cfg.gap} select-none ${className}`}>
      {/* Cropped crystalline 3D "M" emblem (transparent background) */}
      <div className={`relative flex-shrink-0 ${cfg.box} overflow-hidden`}>
        <img
          src={messioraLogo}
          alt=""
          aria-hidden="true"
          loading="eager"
          decoding="async"
          fetchPriority="high"
          className={`relative ${cfg.img} max-w-none object-contain object-top brightness-125 contrast-110 saturate-125 group-hover:scale-105 transition-transform duration-300`}
        />
      </div>

      {/* High-contrast crisp brand typography */}
      <div className="flex flex-col leading-none">
        <span
          className={`${cfg.title} font-extrabold tracking-[0.14em] text-transparent bg-clip-text bg-gradient-to-r from-sky-300 via-blue-400 to-sky-400 drop-shadow-[0_1px_12px_rgba(56,189,248,0.3)]`}
        >
          MESSIORA
        </span>
        <span
          className={`${cfg.subtitle} font-bold tracking-[0.28em] text-sky-400 mt-1`}
        >
          SOLUTIONS
        </span>
      </div>
    </div>
  );
};

export default MessioraLogo;
