import React, { useEffect, useState } from 'react';
import { DiamondFacetIcon } from './Icons';

export interface ImageSlotProps {
  src: string;
  fallbackSrc?: string;
  alt: string;
  aspect?: '4/3' | '16/9' | '3/2' | '1/1' | 'auto';
  position?: string;
  eager?: boolean;
  width?: number;
  height?: number;
  placeholderLabel?: string;
  className?: string;
  imgClassName?: string;
}

const ASPECT_MAP: Record<NonNullable<ImageSlotProps['aspect']>, { className: string; w: number; h: number }> = {
  '4/3': { className: 'aspect-[4/3]', w: 1200, h: 900 },
  '16/9': { className: 'aspect-[16/9]', w: 1600, h: 900 },
  '3/2': { className: 'aspect-[3/2]', w: 1200, h: 800 },
  '1/1': { className: 'aspect-square', w: 900, h: 900 },
  auto: { className: '', w: 1200, h: 800 },
};

/**
 * Reusable resilient luxury image container.
 * - Uses object-fit: cover with explicit width/height and object-position
 * - Lazy loads below the fold; eager when requested (hero)
 * - Falls back from src -> fallbackSrc -> obsidian-to-espresso salon placeholder
 */
export function ImageSlot({
  src,
  fallbackSrc,
  alt,
  aspect = '4/3',
  position = '50% 50%',
  eager = false,
  width,
  height,
  placeholderLabel = 'Photo coming soon',
  className = '',
  imgClassName = '',
}: ImageSlotProps) {
  const [activeSrc, setActiveSrc] = useState<string>(src);
  const [failed, setFailed] = useState<boolean>(false);

  useEffect(() => {
    setActiveSrc(src);
    setFailed(false);
  }, [src]);

  const aspectInfo = ASPECT_MAP[aspect];
  const resolvedWidth = width ?? aspectInfo.w;
  const resolvedHeight = height ?? aspectInfo.h;

  const handleError = () => {
    if (fallbackSrc && activeSrc !== fallbackSrc) {
      setActiveSrc(fallbackSrc);
    } else {
      setFailed(true);
    }
  };

  return (
    <div
      className={`relative overflow-hidden bg-obsidian ${aspectInfo.className} ${className}`}
    >
      {!failed && activeSrc ? (
        <img
          src={activeSrc}
          alt={alt}
          width={resolvedWidth}
          height={resolvedHeight}
          loading={eager ? 'eager' : 'lazy'}
          decoding={eager ? 'sync' : 'async'}
          referrerPolicy="no-referrer"
          onError={handleError}
          style={{ objectPosition: position }}
          className={`h-full w-full object-cover ${imgClassName}`}
        />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-obsidian via-espresso to-walnut/80 px-6 text-center"
        >
          <div className="pointer-events-none flex h-14 w-14 items-center justify-center border border-brass/30 bg-obsidian/40 text-brass/65">
            <DiamondFacetIcon size={28} />
          </div>
          <span className="text-xs font-medium tracking-[0.22em] uppercase text-brass-light/80">
            {placeholderLabel}
          </span>
        </div>
      )}
    </div>
  );
}
