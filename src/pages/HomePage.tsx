import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Sparkles,
  ChevronRight,
  ShieldCheck,
  CheckCircle2,
  Clock
} from 'lucide-react';
import { COMPANY_INFO } from '../data/furnitureData';
import AchievementsSection from '../components/AchievementsSection';
import AboutSection from '../components/AboutSection';
import SectionBackdrop from '../components/SectionBackdrop';
import { SECTION_BACKGROUNDS } from '../data/sectionBackgrounds';
import {
  RevealLabel,
  RevealHeading,
  RevealHighlight,
  RevealParagraph,
  RevealCard,
  RevealImage,
  RevealIcon,
  RevealItem,
  CountUpMetric,
} from '../components/MotionPrimitives';

export default function HomePage() {
  const welcomePillars = [
    {
      label: 'Pillar 01',
      title: 'Design & Craftsmanship',
      description:
        'In-house designs blending contemporary aesthetics with traditions of excellence in craftsmanship and material quality.',
    },
    {
      label: 'Pillar 02',
      title: 'Authorized Dealer',
      description:
        'Known as the premier dealer for Kurl-On Mattresses in Vadodara and a trusted partner for commercial bulk office furniture orders.',
    },
    {
      label: 'Pillar 03',
      title: 'Two Prime Locations',
      description:
        'Serving clients across Vadodara through our flagship showroom at Kothi Char Rasta and retail showroom on Harni Warasiya Ring Road.',
    },
  ];

  const trustHighlights = [
    { icon: CheckCircle2, label: 'Handcrafted Quality', isPhoneFont: false },
    { icon: ShieldCheck, label: 'Authorized Kurl-On Dealer', isPhoneFont: false },
    { icon: Clock, label: 'Serving Vadodara Since 1993', isPhoneFont: true },
  ];

  return (
    <div className="bg-[#F5F3EF]">
      {/* 1. ORIGINAL HERO / BANNER SECTION - Luxury Living Room Photography with Deep Navy Overlay */}
      <section className="relative overflow-hidden bg-[#202C35] text-[#F5F3EF] pt-14 pb-18 lg:py-24 border-b border-[#C5A46D]/25">
        <SectionBackdrop
          src={SECTION_BACKGROUNDS.homeHero}
          tone="hero-navy"
          priority
          positionClassName="object-center"
        />
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-[#C5A46D]/12 rounded-full blur-3xl pointer-events-none z-0" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Content Column: Exact Original Headings & Buttons */}
            <div className="lg:col-span-7 space-y-6">
              <RevealLabel
                as="div"
                immediate
                delay={0.04}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#C5A46D]/15 border border-[#C5A46D]/35 rounded-full text-xs font-semibold text-[#C5A46D] tracking-wider uppercase"
              >
                <RevealIcon immediate delay={0.08}>
                  <Sparkles className="w-3.5 h-3.5 text-[#C5A46D]" />
                </RevealIcon>
                <span className="font-phone-number">Since 1993 · Vadodara, Gujarat</span>
              </RevealLabel>

              <RevealHeading
                as="h1"
                immediate
                delay={0.12}
                className="font-heading text-3xl sm:text-4xl md:text-[46px] lg:text-[52px] font-bold tracking-[-0.015em] text-[#FFFFFF] leading-[1.15]"
              >
                One Stop Place For{' '}
                <RevealHighlight
                  as="span"
                  immediate
                  delay={0.24}
                  className="font-serif-luxury italic font-medium text-[#C5A46D] inline-block"
                >
                  Luxury Furniture!
                </RevealHighlight>
              </RevealHeading>

              <RevealParagraph
                immediate
                delay={0.26}
                className="text-[15px] sm:text-lg text-[#F5F3EF]/90 max-w-2xl font-normal leading-[1.72]"
              >
                {COMPANY_INFO.bannerSubtitle}
              </RevealParagraph>

              {/* Exact Original Highlights from Website Banner with Refined Spacing */}
              <div className="pt-2 border-l-2 border-[#C5A46D] pl-4 space-y-1.5 font-sans">
                <RevealHighlight
                  as="p"
                  immediate
                  delay={0.32}
                  className="text-xs sm:text-sm font-semibold tracking-[0.14em] text-[#C5A46D] uppercase"
                >
                  SOFA SETS | DOUBLE BED | WARDROBE
                </RevealHighlight>
                <RevealHighlight
                  as="p"
                  immediate
                  delay={0.38}
                  className="text-xs sm:text-sm font-medium tracking-[0.14em] text-[#F5F3EF]/85 uppercase"
                >
                  DINING TABLE | OFFICE FURNITURE
                </RevealHighlight>
                <RevealHighlight
                  as="p"
                  immediate
                  delay={0.44}
                  className="text-xs sm:text-sm font-bold tracking-[0.16em] text-[#FFFFFF] uppercase"
                >
                  AND MANY MORE...
                </RevealHighlight>
              </div>

              {/* Original Banner Action Buttons with Luxury Styling */}
              <div className="pt-4 flex flex-wrap items-center gap-4">
                <RevealItem immediate delay={0.48} y={10}>
                  <Link
                    to="/works"
                    className="group/btn btn-luxury-motion inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs font-semibold tracking-wider uppercase text-[#202C35] bg-[#C5A46D] hover:bg-[#DEC498] hover:text-[#202C35] border border-[#C5A46D] hover:border-[#DEC498] rounded-lg shadow-[0_8px_24px_rgba(0,0,0,0.22)] hover:shadow-[0_12px_28px_rgba(197,164,109,0.3)]"
                  >
                    <span>View Our Works</span>
                    <ArrowRight className="w-4 h-4 icon-luxury-motion group-hover/btn:translate-x-1" />
                  </Link>
                </RevealItem>

                <RevealItem immediate delay={0.54} y={10}>
                  <Link
                    to="/products"
                    className="group/btn btn-luxury-motion inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs font-semibold tracking-wider uppercase text-[#F5F3EF] bg-[#172128]/90 hover:bg-[#283742] hover:text-[#FFFFFF] border border-[#C5A46D]/35 hover:border-[#C5A46D] rounded-lg hover:shadow-[0_10px_24px_rgba(0,0,0,0.28)]"
                  >
                    <span>View Our Products</span>
                    <ChevronRight className="w-4 h-4 text-[#C5A46D] icon-luxury-motion group-hover/btn:translate-x-1" />
                  </Link>
                </RevealItem>
              </div>

              {/* Quick Trust Highlights with Refined Contrast */}
              <div className="pt-6 border-t border-[#2E3E4A] flex flex-wrap items-center gap-6 text-xs text-[#B8C3CC]">
                {trustHighlights.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <RevealItem
                      key={item.label}
                      immediate
                      delay={0.58 + idx * 0.06}
                      y={8}
                      className="group/trust flex items-center gap-2"
                    >
                      <RevealIcon immediate delay={0.6 + idx * 0.06}>
                        <Icon className="w-4 h-4 text-[#C5A46D] shrink-0 icon-luxury-motion group-hover/trust:scale-110" />
                      </RevealIcon>
                      <span
                        className={`${
                          item.isPhoneFont ? 'font-phone-number ' : ''
                        }text-[#F5F3EF]/90 font-normal`}
                      >
                        {item.label}
                      </span>
                    </RevealItem>
                  );
                })}
              </div>
            </div>

            {/* Right Hero Image: Original Homepage Photograph with Deep Navy & Champagne Gold Frame */}
            <div className="lg:col-span-5">
              <RevealCard immediate delay={0.28} className="relative group card-luxury-hover rounded-xl">
                <div className="absolute -inset-1 bg-gradient-to-tr from-[#C5A46D]/30 via-[#2E3E4A]/35 to-[#C5A46D]/15 rounded-2xl blur-md group-hover:opacity-100 transition-opacity" />
                <RevealImage
                  immediate
                  delay={0.32}
                  className="relative overflow-hidden rounded-xl border border-[#C5A46D]/35 bg-[#172128] shadow-[0_20px_50px_rgba(12,18,24,0.45)] aspect-[4/3] sm:aspect-[16/11]"
                >
                  <img
                    src={COMPANY_INFO.heroImage}
                    alt="Interior Works"
                    className="card-hover-img w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#172128]/90 via-transparent to-transparent pointer-events-none" />
                  <RevealItem
                    immediate
                    delay={0.48}
                    y={8}
                    className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-[#FFFFFF]"
                  >
                    <div>
                      <span className="font-heading font-semibold block text-[#C5A46D] tracking-wide">
                        Gayatri Furniture Showcase
                      </span>
                      <span className="text-[#B8C3CC] text-[11px] font-normal">Vadodara, Gujarat</span>
                    </div>
                  </RevealItem>
                </RevealImage>
              </RevealCard>
            </div>
          </div>
        </div>
      </section>

      {/* 2. WELCOME TO GAYATRI FURNITURE - Pure White Canvas with Warm Ivory Pillars */}
      <section className="py-16 lg:py-20 bg-[#FFFFFF] border-b border-[#202C35]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <RevealLabel
              delay={0.04}
              className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C5A46D] block"
            >
              Welcome to Gayatri Furniture
            </RevealLabel>
            <RevealHeading
              as="h2"
              delay={0.12}
              className="font-heading text-3xl sm:text-4xl font-bold text-[#202C35] leading-[1.2] tracking-[-0.015em]"
            >
              A Legacy of Quality, Comfort & Design Since{' '}
              <CountUpMetric
                value="1993"
                startFrom={1950}
                duration={1200}
                className="font-stat-number text-[#C5A46D]"
              />
            </RevealHeading>
            <RevealParagraph
              delay={0.2}
              className="text-[#252525]/80 text-[15px] sm:text-base leading-[1.78] font-normal"
            >
              Gayatri Furniture and Gayatri Sales offer a comprehensive destination for luxury furniture in Vadodara, Gujarat. From bespoke living room sofas and ergonomic office suites to bedroom furnishings and dining collections, our showrooms present timeless pieces crafted to exacting standards.
            </RevealParagraph>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            {welcomePillars.map((pillar, idx) => {
              const cardDelay = 0.14 + idx * 0.12;
              return (
                <RevealCard
                  key={pillar.label}
                  delay={cardDelay}
                  className="group card-luxury-hover bg-[#F5F3EF] p-7 rounded-xl border border-[#202C35]/10 space-y-2 hover:border-[#C5A46D] hover:shadow-[0_14px_34px_rgba(32,44,53,0.09)]"
                >
                  <RevealLabel
                    delay={cardDelay + 0.06}
                    className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C5A46D] block font-phone-number"
                  >
                    {pillar.label}
                  </RevealLabel>
                  <RevealHeading
                    as="h3"
                    delay={cardDelay + 0.12}
                    className="font-heading text-lg font-bold text-[#202C35] group-hover:text-[#AD8C54] transition-colors"
                  >
                    {pillar.title}
                  </RevealHeading>
                  <RevealParagraph
                    delay={cardDelay + 0.18}
                    className="text-[13.5px] sm:text-sm text-[#252525]/80 leading-[1.7] font-normal"
                  >
                    {pillar.description}
                  </RevealParagraph>
                </RevealCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. INDEPENDENT STATISTICS SECTION - OUR ACHIEVEMENTS & MILESTONES */}
      <AchievementsSection />

      {/* 4. SEPARATE ABOUT GAYATRI FURNITURE SECTION */}
      <AboutSection />

      {/* 5. HOME PAGE CALL TO ACTION - Deep Navy Blue with Champagne Gold Accents */}
      <section className="py-16 bg-gradient-to-r from-[#172128] via-[#202C35] to-[#172128] text-[#F5F3EF] border-t border-[#2E3E4A]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <RevealLabel
            delay={0.04}
            className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C5A46D] block"
          >
            One Stop Place For Luxury Furniture
          </RevealLabel>
          <RevealHeading
            as="h2"
            delay={0.12}
            className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-[#FFFFFF] leading-tight"
          >
            Ready to Furnish Your Space in Vadodara?
          </RevealHeading>
          <RevealParagraph
            delay={0.2}
            className="text-sm sm:text-[15px] text-[#B8C3CC] max-w-xl mx-auto leading-[1.72] font-normal"
          >
            Browse our full catalog on Our Products page or schedule a personal visit to our showrooms.
          </RevealParagraph>
          <div className="pt-3 flex flex-wrap items-center justify-center gap-4">
            <RevealItem delay={0.28} y={10}>
              <Link
                to="/products"
                className="group/btn btn-luxury-motion inline-flex items-center gap-2 px-6 py-3.5 text-xs font-semibold tracking-wider uppercase text-[#202C35] bg-[#C5A46D] hover:bg-[#DEC498] hover:text-[#202C35] border border-[#C5A46D] hover:border-[#DEC498] rounded-lg shadow-sm hover:shadow-[0_10px_24px_rgba(197,164,109,0.28)]"
              >
                <span>Explore All Products</span>
                <ArrowRight className="w-3.5 h-3.5 icon-luxury-motion group-hover/btn:translate-x-1" />
              </Link>
            </RevealItem>
            <RevealItem delay={0.34} y={10}>
              <Link
                to="/branches"
                className="btn-luxury-motion inline-flex items-center gap-2 px-6 py-3.5 text-xs font-semibold tracking-wider uppercase text-[#F5F3EF] bg-transparent hover:bg-[#283742] border border-[#C5A46D]/45 hover:border-[#C5A46D] rounded-lg"
              >
                <span>View Our Branches</span>
              </Link>
            </RevealItem>
          </div>
        </div>
      </section>
    </div>
  );
}
