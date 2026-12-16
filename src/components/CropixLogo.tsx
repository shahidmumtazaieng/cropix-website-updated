import React from 'react';

export interface CropixLogoProps {
  variant?: 'light' | 'dark' | 'auto';
  showTagline?: boolean;
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'hero';
  layout?: 'horizontal' | 'stacked' | 'badge' | 'image-only';
}

const LOGO_SRC = '/assets/aistudio/Cropix_itel_logo_39796aea.jpeg';

export const CropixLogo: React.FC<CropixLogoProps> = ({
  variant = 'light',
  showTagline = true,
  className = '',
  size = 'md',
  layout = 'horizontal',
}) => {
  const isDark = variant === 'dark';

  // Emblem and Container Dimensions
  const emblemSizes = {
    sm: 'w-9 h-9',
    md: 'w-11 h-11',
    lg: 'w-14 h-14',
    xl: 'w-20 h-20',
    hero: 'w-28 h-28 sm:w-32 sm:h-32',
  };

  const titleSizes = {
    sm: 'text-base tracking-[0.18em]',
    md: 'text-lg sm:text-xl tracking-[0.2em]',
    lg: 'text-2xl sm:text-3xl tracking-[0.22em]',
    xl: 'text-3xl sm:text-4xl tracking-[0.22em]',
    hero: 'text-4xl sm:text-5xl tracking-[0.24em]',
  };

  const badgeSizes = {
    sm: 'w-32 sm:w-40 max-w-full',
    md: 'w-44 sm:w-56 max-w-full',
    lg: 'w-56 sm:w-72 max-w-full',
    xl: 'w-64 sm:w-80 md:w-96 max-w-full',
    hero: 'w-64 sm:w-80 md:w-96 max-w-full',
  };

  // Pure Image-Only Display
  if (layout === 'image-only') {
    return (
      <img
        src={LOGO_SRC}
        alt="Cropix International (SMC Pvt.) Ltd."
        className={`object-contain select-none ${badgeSizes[size]} ${className}`}
      />
    );
  }

  // Badge layout: Displays the official uploaded artwork on a crisp, elevated card
  if (layout === 'badge') {
    return (
      <div className={`p-3.5 sm:p-5 bg-white rounded-2xl border border-[#E4E7EC] shadow-md flex flex-col items-center text-center select-none max-w-full ${className}`}>
        <img
          src={LOGO_SRC}
          alt="Cropix International (SMC Pvt.) Ltd. Logo"
          className={`${badgeSizes[size]} h-auto object-contain rounded-xl`}
        />
        {showTagline && (
          <div className="mt-2 text-[9px] sm:text-[10px] font-bold tracking-[0.22em] sm:tracking-[0.26em] text-[#0B254A] uppercase flex flex-wrap items-center justify-center gap-1">
            <span>STRATEGY</span>
            <span className="text-[#C5A04A] font-extrabold mx-0.5">.</span>
            <span>GROWTH</span>
            <span className="text-[#C5A04A] font-extrabold mx-0.5">.</span>
            <span>SUCCESS</span>
            <span className="text-[#C5A04A] font-extrabold ml-0.5">.</span>
          </div>
        )}
      </div>
    );
  }

  // Stacked layout (centered vertically for corporate cards, hero badges, modals)
  if (layout === 'stacked') {
    return (
      <div className={`flex flex-col items-center text-center select-none max-w-full ${className}`}>
        <div className="p-2 sm:p-2.5 bg-white rounded-xl shadow-md border border-[#C5A04A]/50 overflow-hidden max-w-full">
          <img
            src={LOGO_SRC}
            alt="Cropix International (SMC Pvt.) Ltd."
            className={`${badgeSizes[size]} h-auto object-contain rounded-lg`}
          />
        </div>
      </div>
    );
  }

  // Horizontal layout (for sticky navbar, drawer, footer)
  return (
    <div className={`flex items-center gap-2 sm:gap-3 select-none min-w-0 ${className}`}>
      {/* Official Uploaded Logo Asset Tile */}
      <div
        className={`relative ${emblemSizes[size]} shrink-0 overflow-hidden rounded-xl bg-white p-1 border border-[#C5A04A]/30 shadow-xs flex items-center justify-center`}
      >
        <img
          src={LOGO_SRC}
          alt="Cropix International Logo"
          className="w-full h-full object-contain"
        />
      </div>

      <div className="flex flex-col justify-center leading-none min-w-0">
        {/* CROPIX Wordmark with golden X stroke */}
        <div className={`flex items-baseline font-['Cinzel',serif] font-black ${titleSizes[size]}`}>
          <span className={isDark ? 'text-white' : 'text-[#0B254A]'}>CROPI</span>
          <span className="relative inline-block">
            <span className={isDark ? 'text-white' : 'text-[#0B254A]'}>X</span>
            {/* The signature golden top-right stroke on the X */}
            <span
              className="absolute top-0 right-0 w-[55%] h-[55%] text-[#C5A04A] overflow-hidden pointer-events-none"
              style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 0)' }}
            >
              X
            </span>
          </span>
        </div>

        {/* — INTERNATIONAL — */}
        <div className="flex items-center gap-1 sm:gap-1.5 mt-0.5">
          <div className="h-[1px] w-2 sm:w-2.5 bg-[#C5A04A] shrink-0" />
          <span className="text-[8px] sm:text-[10px] font-bold tracking-[0.2em] sm:tracking-[0.24em] text-[#C5A04A] uppercase whitespace-nowrap">
            INTERNATIONAL
          </span>
          <div className="h-[1px] w-2 sm:w-2.5 bg-[#C5A04A] shrink-0" />
        </div>

        {/* — (SMC PVT.) LTD. — & Tagline */}
        <div className="flex items-center gap-1.5 mt-0.5">
          <span
            className={`text-[7.5px] sm:text-[9px] font-bold tracking-[0.14em] sm:tracking-[0.16em] uppercase whitespace-nowrap ${
              isDark ? 'text-slate-300' : 'text-[#0B254A]'
            }`}
          >
            (SMC PVT.) LTD.
          </span>
          {showTagline && (
            <>
              <span className="text-[#C5A04A] text-[9px] font-bold hidden sm:inline">·</span>
              <span className="text-[8px] sm:text-[9px] font-bold tracking-[0.18em] text-[#43845B] uppercase hidden sm:inline whitespace-nowrap">
                Strategy · Growth · Success
              </span>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
