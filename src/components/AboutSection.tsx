import React, { useState } from 'react';
import {
  RevealHeading,
  RevealSubheading,
  RevealParagraph,
  RevealRule,
  RevealIcon,
  RevealImage,
  RevealCard,
  RevealItem,
} from './MotionPrimitives';

function EditorialPhoto({
  src,
  alt,
  className,
  fallbackTitle
}: {
  src: string;
  alt: string;
  className: string;
  fallbackTitle: string;
}) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`${className} bg-gradient-to-br from-[#202C35] via-[#2E3E4A] to-[#172128] flex flex-col items-center justify-center p-6 text-center`}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 64 48"
          className="w-12 h-10 text-[#C5A46D] mb-3"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path d="M10 26V18a6 6 0 0 1 6-6h32a6 6 0 0 1 6 6v8" />
          <path d="M6 26h52v8H6z" />
          <path d="M12 34v6M52 34v6" />
        </svg>
        <span className="font-heading text-sm text-[#F5F3EF]">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}

export default function AboutSection() {
  return (
    <section
      aria-labelledby="about-gayatri-heading"
      className="py-16 lg:py-24 bg-[#FFFFFF]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Asymmetric Editorial Narrative (7 Columns) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-3">
              <RevealRule origin="left" delay={0.04} className="w-12 h-[2px] bg-[#C5A46D]" />
              <RevealIcon delay={0.1}>
                <span className="w-1.5 h-1.5 rotate-45 border border-[#C5A46D] block" />
              </RevealIcon>
            </div>

            <div>
              <RevealHeading
                as="h2"
                id="about-gayatri-heading"
                delay={0.1}
                className="font-heading text-3xl sm:text-4xl lg:text-[40px] font-bold text-[#202C35] leading-[1.18] tracking-[-0.015em] [text-wrap:balance]"
              >
                About Gayatri Furniture
              </RevealHeading>

              <RevealSubheading
                as="p"
                delay={0.2}
                className="font-serif-luxury italic text-lg sm:text-xl lg:text-[23px] font-medium text-[#AD8C54] mt-3 leading-snug"
              >
                Three Decades of Comfort, Quality &amp; Trust
              </RevealSubheading>
            </div>

            <RevealRule origin="left" delay={0.26} className="w-20 h-[1px] bg-[#C5A46D]/55" />

            <RevealParagraph
              delay={0.3}
              className="text-[15px] sm:text-base text-[#252525]/85 leading-[1.85] font-normal max-w-2xl"
            >
              Since 1993, Gayatri Furniture and Gayatri Sales have been bringing comfort, elegance and quality craftsmanship to homes and workplaces. We believe furniture is more than just design — it is about creating spaces that reflect your lifestyle, personality and comfort. With a passion for quality and a commitment to customer satisfaction, we continue to make every space special.
            </RevealParagraph>

            {/* Architectural Furniture Elevation Motif */}
            <RevealItem
              delay={0.38}
              y={10}
              className="pt-6 border-t border-[#202C35]/12 flex items-end justify-between gap-6"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 280 48"
                className="w-56 sm:w-64 h-11 text-[#C5A46D]"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M16 32V20c0-3.5 2.5-6 6-6h56c3.5 0 6 2.5 6 6v12" />
                <path d="M10 24h8v12h-8zM82 24h8v12h-8z" />
                <path d="M18 30h64v6H18z" />
                <path d="M14 36v5M86 36v5" />
                <line x1="108" y1="36" x2="178" y2="36" strokeDasharray="3 3" opacity="0.6" />
                <path d="M196 32V21c0-3 2.5-5 5.5-5h25c3 0 5.5 2 5.5 5v11" />
                <path d="M192 26h40v10h-40z" />
                <path d="M197 36v5M227 36v5" />
                <path d="M254 41V13" />
                <path d="M246 41h16" />
                <path d="M245 13h18l-3-7h-12l-3 7z" />
              </svg>
              <RevealRule origin="left" delay={0.44} className="hidden sm:block w-16 h-[1px] bg-[#C5A46D]/55 mb-3" />
            </RevealItem>
          </div>

          {/* Right Asymmetric Furniture & Interior Lookbook Frame (5 Columns) */}
          <div className="lg:col-span-5">
            <div className="relative w-full max-w-md mx-auto lg:max-w-none pb-8 sm:pb-10 pl-4 sm:pl-6">
              <RevealIcon delay={0.32} className="absolute -top-2 -right-2 pointer-events-none">
                <span
                  aria-hidden="true"
                  className="w-7 h-7 border-t-2 border-r-2 border-[#C5A46D]/80 block"
                />
              </RevealIcon>

              {/* Primary Showroom Furniture Frame */}
              <RevealCard
                delay={0.16}
                className="group card-luxury-hover relative bg-[#F5F3EF] p-2.5 rounded-xl border border-[#C5A46D]/40 shadow-[0_18px_40px_rgba(32,44,53,0.1)] hover:border-[#C5A46D] hover:shadow-[0_24px_48px_rgba(32,44,53,0.16)]"
              >
                <RevealImage delay={0.22} className="relative aspect-[40/43] overflow-hidden rounded-lg bg-[#202C35]">
                  <EditorialPhoto
                    src="/Gayatri Products/About Gayatri Furniture.jpg"
                    alt="Gayatri Furniture Luxury Showroom Display"
                    fallbackTitle="Gayatri Furniture Showroom"
                    className="card-hover-img w-full h-full object-cover object-center"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#172128]/35 via-transparent to-transparent pointer-events-none"
                  />
                </RevealImage>
              </RevealCard>

              {/* Secondary Layered Interior Vignette */}
              <RevealCard
                delay={0.34}
                className="group/sub card-luxury-hover absolute left-0 bottom-0 w-40 sm:w-48 bg-[#202C35] p-1.5 rounded-xl border border-[#C5A46D]/75 shadow-[0_16px_36px_rgba(32,44,53,0.28)] hover:border-[#C5A46D]"
              >
                <RevealImage delay={0.4} className="relative aspect-[4/3] overflow-hidden rounded-lg bg-[#172128]">
                  <EditorialPhoto
                    src="/Gayatri Pics/Hall Interior Works.jpg"
                    alt="Gayatri Furniture Hall Interior Craftsmanship"
                    fallbackTitle="Interior Craftsmanship"
                    className="card-hover-img w-full h-full object-cover object-center"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#172128]/40 via-transparent to-transparent pointer-events-none"
                  />
                </RevealImage>
              </RevealCard>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
