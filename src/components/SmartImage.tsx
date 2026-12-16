import React, { useState } from 'react';

export interface SmartImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src?: string;
  alt: string;
  fallbackLabel?: string;
  studioFraming?: boolean;
}

const POSTER_OR_VERTICAL_MARKERS = [
  'SS_Dispensors_f3f1e84d',
  'WhatsApp_Image_2026-10-25_at_9.34.41_AM_c502a98b',
  'WhatsApp_Image_2026-09-23_at_6.11.41_AM__1__a83f7d08',
  'WhatsApp_Image_2026-09-23_at_6.11.41_AM_b1dc80d4',
  'WhatsApp_Image_2026-09-23_at_6.29.27_AM_d38495a0',
  'WhatsApp_Image_2026-09-23_at_6.11.40_AM__1__9f794726',
  'WhatsApp_Image_2026-09-23_at_6.11.40_AM__2__f96e9d9e',
  'WhatsApp_Image_2026-09-23_at_6.29.28_AM__1__5019e7fd',
  'WhatsApp_Image_2026-09-23_at_6.29.28_AM__2__cf2becd8',
  'CROPIX_News_Business_Broadcast_8928860c',
  'Channel_Water_Mark_a7d121ce',
  'Cropix_itel_logo_39796aea',
  'Niche_Faisalabad_Green_Logo_531e1a6d',
  'University_of_Agriculture_Faisalabad_Emblem_f5f715ac',
];

export function isPosterOrStudioAsset(src?: string): boolean {
  if (!src) return false;
  return POSTER_OR_VERTICAL_MARKERS.some((marker) => src.includes(marker));
}

export function getStudioBackdropClass(src?: string): string {
  if (!src) return 'bg-[#0B1524]';
  if (src.includes('SS_Dispensors_f3f1e84d')) return 'bg-[#06090F]';
  if (src.includes('CROPIX_News_Business_Broadcast_8928860c')) return 'bg-[#061224]';
  if (
    src.includes('Channel_Water_Mark_a7d121ce') ||
    src.includes('Cropix_itel_logo_39796aea') ||
    src.includes('Niche_Faisalabad_Green_Logo_531e1a6d') ||
    src.includes('University_of_Agriculture_Faisalabad_Emblem_f5f715ac')
  ) {
    return 'bg-white';
  }
  if (isPosterOrStudioAsset(src)) return 'bg-[#0A1422]';
  return 'bg-[#F4F2EB]';
}

export const SmartImage: React.FC<SmartImageProps> = ({
  src,
  alt,
  className = '',
  fallbackLabel,
  studioFraming = false,
  loading = 'lazy',
  decoding = 'async',
  referrerPolicy = 'no-referrer',
  onError,
  ...rest
}) => {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#0F2A1E] to-[#163A29] text-white/85 px-4 py-6 text-center select-none ${className}`}
      >
        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#52B788] mb-1">
          Cropix International
        </span>
        <span className="text-xs font-medium text-white/80 line-clamp-2 max-w-[220px]">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  const autoPoster = studioFraming && isPosterOrStudioAsset(src);
  const resolvedClass = autoPoster
    ? `${className.replace(/\bobject-cover\b/g, 'object-contain')} ${getStudioBackdropClass(src)}`
    : className;

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding={decoding}
      referrerPolicy={referrerPolicy}
      className={resolvedClass}
      onError={(e) => {
        setHasError(true);
        if (onError) onError(e);
      }}
      {...rest}
    />
  );
};
