import React from 'react';
import {
  RevealHeading,
  RevealCard,
  RevealLabel,
  RevealParagraph,
  RevealRule,
  RevealIcon,
  CountUpMetric,
} from './MotionPrimitives';

interface MilestoneItem {
  id: string;
  indexLabel: string;
  value: string;
  label: string;
  variant: 'ivory' | 'charcoal' | 'parchment';
}

const MILESTONES: MilestoneItem[] = [
  {
    id: 'milestone-01',
    indexLabel: '01',
    value: '630K+',
    label: 'Furniture and Home design',
    variant: 'ivory'
  },
  {
    id: 'milestone-02',
    indexLabel: '02',
    value: '240K+',
    label: 'New Interior design theme',
    variant: 'charcoal'
  },
  {
    id: 'milestone-03',
    indexLabel: '03',
    value: '960%',
    label: 'Happy clients more for this',
    variant: 'parchment'
  }
];

export default function AchievementsSection() {
  return (
    <section
      aria-labelledby="achievements-milestones-heading"
      className="py-16 lg:py-24 bg-[#F5F3EF] border-b border-[#202C35]/10"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Prominent Main Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12 lg:mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <RevealRule delay={0.04} className="w-10 h-[1px] bg-[#C5A46D]" />
            <RevealIcon delay={0.1}>
              <span className="w-2 h-2 rotate-45 border border-[#C5A46D] block" />
            </RevealIcon>
            <RevealRule delay={0.04} className="w-10 h-[1px] bg-[#C5A46D]" />
          </div>
          <RevealHeading
            as="h2"
            id="achievements-milestones-heading"
            delay={0.12}
            className="font-heading text-2xl sm:text-3xl lg:text-[36px] font-bold text-[#202C35] tracking-[0.02em] leading-[1.2] [text-wrap:balance]"
          >
            OUR ACHIEVEMENTS &amp; MILESTONES
          </RevealHeading>
        </div>

        {/* Independent Three-Card Statistics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {MILESTONES.map((item, idx) => {
            const isCharcoal = item.variant === 'charcoal';
            const isParchment = item.variant === 'parchment';
            const baseDelay = 0.14 + idx * 0.13;

            const cardClasses = isCharcoal
              ? 'bg-[#202C35] text-[#F5F3EF] border-[#2E3E4A] hover:border-[#C5A46D] shadow-[0_18px_44px_rgba(32,44,53,0.22)] hover:shadow-[0_24px_52px_rgba(32,44,53,0.3)]'
              : isParchment
                ? 'bg-gradient-to-br from-[#FFFFFF] via-[#FAF9F6] to-[#ECE8E0] text-[#252525] border-[#C5A46D]/40 hover:border-[#C5A46D] shadow-[0_12px_34px_rgba(32,44,53,0.06)] hover:shadow-[0_18px_42px_rgba(32,44,53,0.11)]'
                : 'bg-[#FFFFFF] text-[#252525] border-[#202C35]/12 hover:border-[#C5A46D] shadow-[0_12px_34px_rgba(32,44,53,0.06)] hover:shadow-[0_18px_42px_rgba(32,44,53,0.11)]';

            const numberColor = isCharcoal ? 'text-[#FFFFFF]' : 'text-[#202C35]';
            const suffixColor = 'text-[#C5A46D]';
            const labelColor = isCharcoal ? 'text-[#F5F3EF]/85' : 'text-[#252525]/80';
            const indexColor = isCharcoal ? 'text-[#C5A46D]' : 'text-[#AD8C54]';
            const cornerColor = isCharcoal
              ? 'border-[#C5A46D]/55 group-hover:border-[#C5A46D]'
              : 'border-[#C5A46D]/65 group-hover:border-[#202C35]';

            return (
              <RevealCard
                key={item.id}
                delay={baseDelay}
                className={`group card-luxury-hover relative overflow-hidden rounded-2xl border p-8 sm:p-9 lg:p-10 ${cardClasses}`}
              >
                {/* Architectural Line Pattern Background per Card */}
                {item.variant === 'ivory' && (
                  <svg
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 h-full w-full text-[#C5A46D] opacity-[0.1]"
                  >
                    <defs>
                      <pattern
                        id="milestone-grid-01"
                        width="32"
                        height="32"
                        patternUnits="userSpaceOnUse"
                      >
                        <path
                          d="M 32 0 L 0 0 0 32"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="0.7"
                        />
                      </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#milestone-grid-01)" />
                  </svg>
                )}

                {item.variant === 'charcoal' && (
                  <svg
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 h-full w-full text-[#C5A46D] opacity-[0.11]"
                  >
                    <defs>
                      <pattern
                        id="milestone-diag-02"
                        width="28"
                        height="28"
                        patternUnits="userSpaceOnUse"
                        patternTransform="rotate(35)"
                      >
                        <line
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="28"
                          stroke="currentColor"
                          strokeWidth="0.75"
                        />
                      </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#milestone-diag-02)" />
                    <circle
                      cx="88%"
                      cy="18%"
                      r="86"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="0.75"
                    />
                    <circle
                      cx="88%"
                      cy="18%"
                      r="60"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="0.5"
                    />
                  </svg>
                )}

                {item.variant === 'parchment' && (
                  <svg
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 h-full w-full text-[#202C35] opacity-[0.06]"
                  >
                    <defs>
                      <pattern
                        id="milestone-arch-03"
                        width="48"
                        height="48"
                        patternUnits="userSpaceOnUse"
                      >
                        <path
                          d="M0 48 A24 24 0 0 1 48 48"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="0.75"
                        />
                      </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#milestone-arch-03)" />
                  </svg>
                )}

                {/* Subtle Architectural Corner Miter Brackets */}
                <span
                  aria-hidden="true"
                  className={`absolute top-4 left-4 w-3 h-3 border-t border-l transition-colors duration-300 ${cornerColor}`}
                />
                <span
                  aria-hidden="true"
                  className={`absolute top-4 right-4 w-3 h-3 border-t border-r transition-colors duration-300 ${cornerColor}`}
                />
                <span
                  aria-hidden="true"
                  className={`absolute bottom-4 left-4 w-3 h-3 border-b border-l transition-colors duration-300 ${cornerColor}`}
                />
                <span
                  aria-hidden="true"
                  className={`absolute bottom-4 right-4 w-3 h-3 border-b border-r transition-colors duration-300 ${cornerColor}`}
                />

                {/* Card Content - Individually Sequenced Elements */}
                <div className="relative z-10 flex flex-col items-center text-center">
                  {/* Decorative Numeral Index (01 / 02 / 03) */}
                  <RevealLabel
                    as="div"
                    delay={baseDelay + 0.08}
                    className="flex items-center justify-center gap-3 mb-6"
                  >
                    <span className="w-6 h-[1px] bg-[#C5A46D]/60 transition-all duration-300 group-hover:w-9 group-hover:bg-[#C5A46D]" />
                    <span
                      className={`font-stat-number text-base sm:text-lg font-bold tracking-[0.14em] ${indexColor}`}
                    >
                      {item.indexLabel}
                    </span>
                    <span className="w-6 h-[1px] bg-[#C5A46D]/60 transition-all duration-300 group-hover:w-9 group-hover:bg-[#C5A46D]" />
                  </RevealLabel>

                  {/* Large Count-Up Statistic */}
                  <div
                    className={`text-4xl sm:text-5xl lg:text-[56px] font-bold leading-none tracking-tight ${numberColor}`}
                  >
                    <CountUpMetric
                      value={item.value}
                      className="font-stat-number"
                      suffixClassName={suffixColor}
                    />
                  </div>

                  {/* Tapered Champagne Gold Accent Rule */}
                  <RevealRule
                    delay={baseDelay + 0.16}
                    className="w-16 h-[2px] bg-gradient-to-r from-transparent via-[#C5A46D] to-transparent my-6 transition-all duration-300 group-hover:w-24"
                  />

                  {/* Statistic Description */}
                  <RevealParagraph
                    delay={baseDelay + 0.22}
                    className={`text-sm sm:text-[15px] font-medium tracking-[0.01em] leading-relaxed max-w-[230px] ${labelColor}`}
                  >
                    {item.label}
                  </RevealParagraph>
                </div>
              </RevealCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
