import React from 'react';

export type BackdropTone = 'hero-navy' | 'banner-navy';

interface SectionBackdropProps {
  src: string;
  tone: BackdropTone;
  priority?: boolean;
  positionClassName?: string;
}

const OVERLAY_STYLES: Record<BackdropTone, { primary: string; secondary: string }> = {
  'hero-navy': {
    primary: 'bg-[#202C35]/60',
    secondary: 'bg-gradient-to-b from-[#172128]/18 via-transparent to-[#172128]/24',
  },
  'banner-navy': {
    primary: 'bg-[#202C35]/60',
    secondary: 'bg-gradient-to-b from-[#172128]/18 via-transparent to-[#172128]/24',
  },
};

export default function SectionBackdrop({
  src,
  tone,
  priority = false,
  positionClassName = 'object-center',
}: SectionBackdropProps) {
  const overlay = OVERLAY_STYLES[tone];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-0 w-full h-full z-0 overflow-hidden bg-[#202C35]"
    >
      {/* Full-width edge-to-edge hero background image (cover, center center, no-repeat) */}
      <img
        src={src}
        alt=""
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        referrerPolicy="no-referrer"
        className={`block w-full h-full object-cover ${positionClassName}`}
      />

      {/* Consistent semi-transparent Deep Navy Blue (#202C35) overlay across full width */}
      <div className={`absolute inset-0 w-full h-full ${overlay.primary}`} />
      <div className={`absolute inset-0 w-full h-full ${overlay.secondary}`} />
    </div>
  );
}
