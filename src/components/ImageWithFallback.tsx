import React, { useState } from 'react';
import { BRAND_INFO } from '../data/epoxyData';

interface ImageWithFallbackProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  fallbackTitle?: string;
}

export const ImageWithFallback: React.FC<ImageWithFallbackProps> = ({
  src,
  alt,
  fallbackTitle,
  className = '',
  ...rest
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#263443] via-[#2459DC]/35 to-[#344456] text-white p-8 text-center ${className}`}
      >
        <img
          src={BRAND_INFO.emblemSrc}
          alt=""
          aria-hidden="true"
          className="w-12 h-12 object-contain mb-3 opacity-80"
        />
        <span className="font-display font-bold text-lg tracking-wide">
          {fallbackTitle || alt}
        </span>
        <span className="text-xs text-white/75 mt-1">Epoxy Direct · Houston, TX</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
      {...rest}
    />
  );
};
