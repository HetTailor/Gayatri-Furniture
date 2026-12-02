import React from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  CheckCircle2,
  ArrowRight,
  ChevronRight
} from 'lucide-react';
import { COMPANY_INFO } from '../data/furnitureData';
import SectionBackdrop from '../components/SectionBackdrop';
import { SECTION_BACKGROUNDS } from '../data/sectionBackgrounds';
import {
  RevealLabel,
  RevealHeading,
  RevealSubheading,
  RevealParagraph,
  RevealHighlight,
  RevealBreadcrumb,
  RevealCard,
  RevealImage,
  RevealIcon,
  RevealRule,
  RevealItem,
  CountUpMetric,
} from '../components/MotionPrimitives';

export default function AboutPage() {
  return (
    <div className="bg-[#F5F3EF]">
      {/* Page Header Banner - Furniture Craftsmanship Photography */}
      <section className="relative overflow-hidden bg-[#202C35] text-[#F5F3EF] py-14 sm:py-20 border-b border-[#C5A46D]/25">
        <SectionBackdrop
          src={SECTION_BACKGROUNDS.aboutBanner}
          tone="banner-navy"
          priority
          positionClassName="object-bottom lg:object-[50%_96%]"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <RevealLabel
            as="div"
            immediate
            delay={0.04}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#202C35]/60 backdrop-blur-xs border border-[#C5A46D]/55 rounded-full text-xs font-semibold text-[#C5A46D] tracking-wider uppercase mb-4"
          >
            <RevealIcon immediate delay={0.08}>
              <Sparkles className="w-3.5 h-3.5 text-[#C5A46D]" />
            </RevealIcon>
            <span className="font-phone-number">Serving Vadodara, Gujarat Since 1993</span>
          </RevealLabel>
          <RevealHeading
            as="h1"
            immediate
            delay={0.12}
            className="font-heading text-3xl sm:text-4xl md:text-[46px] font-bold tracking-[-0.015em] text-[#FFFFFF] leading-[1.16] drop-shadow-[0_2px_10px_rgba(16,24,31,0.75)]"
          >
            About Us
          </RevealHeading>
          <RevealSubheading
            as="p"
            immediate
            delay={0.22}
            className="font-serif-luxury italic text-[#C5A46D] text-lg sm:text-[22px] mt-3 font-medium drop-shadow-[0_2px_8px_rgba(16,24,31,0.8)]"
          >
            "Let's Make your Living Better!"
          </RevealSubheading>
          <RevealBreadcrumb
            immediate
            delay={0.32}
            className="flex items-center justify-center gap-2 text-xs text-[#FFFFFF] mt-4 font-normal drop-shadow-[0_1px_6px_rgba(16,24,31,0.8)]"
          >
            <Link to="/" className="link-luxury-underline hover:text-[#C5A46D] transition-colors">Home</Link>
            <span className="text-[#C5A46D]/75">/</span>
            <span className="text-[#FFFFFF] font-medium">About Us</span>
          </RevealBreadcrumb>
        </div>
      </section>

      {/* Main About Story Section */}
      <section className="py-16 lg:py-24 bg-[#FFFFFF] border-b border-[#202C35]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Column: Original Photograph */}
            <div className="lg:col-span-5 space-y-6">
              <RevealCard
                delay={0.08}
                className="group card-luxury-hover relative rounded-2xl overflow-hidden shadow-[0_12px_36px_rgba(32,44,53,0.09)] hover:shadow-[0_18px_44px_rgba(32,44,53,0.14)] border border-[#C5A46D]/35 hover:border-[#C5A46D] bg-[#FFFFFF] p-2.5"
              >
                <RevealImage delay={0.14} className="overflow-hidden rounded-xl">
                  <img
                    src={COMPANY_INFO.aboutImage}
                    alt="About Gayatri Furniture"
                    className="card-hover-img w-full h-auto rounded-xl object-cover"
                  />
                </RevealImage>
                <div className="p-4 bg-[#F5F3EF] rounded-b-xl border-t border-[#202C35]/10 text-center">
                  <RevealHeading
                    as="h4"
                    delay={0.22}
                    className="font-heading text-base font-bold text-[#202C35]"
                  >
                    Gayatri Furniture & Gayatri Sales
                  </RevealHeading>
                  <RevealParagraph
                    delay={0.28}
                    className="text-[13px] text-[#5C656C] mt-1 font-normal"
                  >
                    Design & Hand-Craftsmanship in Vadodara, Gujarat
                  </RevealParagraph>
                </div>
              </RevealCard>

              {/* Dealership Card */}
              <RevealCard
                delay={0.22}
                className="group card-luxury-hover bg-[#202C35] rounded-xl border border-[#2E3E4A] hover:border-[#C5A46D] p-6 shadow-[0_10px_28px_rgba(32,44,53,0.14)] hover:shadow-[0_16px_38px_rgba(32,44,53,0.22)] flex items-center gap-4"
              >
                <RevealImage
                  delay={0.28}
                  className="bg-[#FFFFFF] p-3 rounded-lg border border-[#C5A46D]/40 shrink-0 shadow-xs overflow-hidden"
                >
                  <img
                    src={COMPANY_INFO.dealershipLogo}
                    alt="Mattress of India - Kurl-On"
                    className="card-hover-img h-10 w-auto object-contain"
                  />
                </RevealImage>
                <div>
                  <RevealLabel
                    delay={0.32}
                    className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C5A46D] block"
                  >
                    Authorized Dealership
                  </RevealLabel>
                  <RevealParagraph
                    delay={0.38}
                    className="text-xs font-semibold text-[#F5F3EF] mt-0.5 leading-snug"
                  >
                    {COMPANY_INFO.dealershipTitle}
                  </RevealParagraph>
                </div>
              </RevealCard>
            </div>

            {/* Right Column: Original Verbatim Text with High-End Editorial Typography */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <RevealHeading
                  as="h2"
                  delay={0.08}
                  className="font-heading text-3xl sm:text-4xl font-bold text-[#202C35] leading-tight"
                >
                  Let's Make your Living Better!
                </RevealHeading>
                <RevealSubheading
                  as="h3"
                  delay={0.16}
                  className="font-serif-luxury italic text-lg sm:text-[22px] font-medium text-[#AD8C54] mt-2 leading-snug"
                >
                  Gayatri Furniture and Gayatri Sales Since 1993 – A One Stop Place For Luxury Furniture!
                </RevealSubheading>
              </div>

              {/* Exact Paragraph 1 */}
              <div className="space-y-4 text-[#252525]/85 text-[15px] sm:text-base leading-[1.82] font-normal">
                <RevealParagraph delay={0.22}>
                  Gayatri Furniture and Gayatri Sales Since 1993 – “A One Stop Place For Luxury Furniture!” with varied experience in the field of design, interiors and Retail. We at Vadodara, Gujarat believe that your home should be your haven, where you dine, work, sleep, dream and live. The brand should inspire you to make a home that reflects your personality and your aesthetics. Your home should be the most comfortable place for you and it is rightly said that the things we love always tell a story and reflect who we are. Our passion for creating and providing furniture options that breathe easy and exude strong aesthetics comes from the gap we saw in the Indian market. It is a daunting task to find a sofa or a piece of furniture that could provide you comfort, beauty and priced fairly all at the same time.
                </RevealParagraph>

                {/* Exact Paragraph 2 */}
                <RevealParagraph delay={0.28}>
                  At Vadodara, Gujarat, we take great pride in Design And Hand-Craftsmanship Of Our Products. Our in-house designers create time honed designs. Our designs blend contemporary sensibilities with traditions of excellence in craftsmanship and quality. Our products whether a Sofa Sets, Recliners, Loungers, Couches, Double Bed, Mattresses, Wardrobes/Cupboards, Dressing Table, TV Units, Dining Table, Office Furniture, Study Table and Many More are Made In India to the most exacting standards and designed in styles, so that they bring exceptional beauty to your home.
                </RevealParagraph>

                {/* Exact Paragraph 3 */}
                <RevealHighlight
                  as="div"
                  delay={0.34}
                  className="p-5 bg-[#F5F3EF] border-l-3 border-[#C5A46D] rounded-r-lg font-medium text-[#202C35]"
                >
                  <p className="leading-relaxed">
                    We are known for the Best Dealer for the Kurl-On Mattress and also Deal in Bulk Orders of Office Furniture.
                  </p>
                </RevealHighlight>
              </div>

              {/* Exact Original Statistics with Clear, Prominent Typography & Smooth Count-Up */}
              <div className="pt-8 border-t border-[#202C35]/12">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  {COMPANY_INFO.stats.map((stat, idx) => {
                    const cardDelay = 0.1 + idx * 0.12;
                    return (
                      <RevealCard
                        key={idx}
                        delay={cardDelay}
                        className="group card-luxury-hover bg-[#F5F3EF] p-6 rounded-xl border border-[#202C35]/10 shadow-xs text-center hover:border-[#C5A46D] hover:shadow-[0_12px_28px_rgba(32,44,53,0.09)]"
                      >
                        <h4 className="font-stat-number text-4xl sm:text-5xl font-bold text-[#202C35] tracking-tight">
                          <CountUpMetric
                            value={stat.value}
                            className="font-stat-number"
                            suffixClassName="text-[#C5A46D]"
                          />
                        </h4>
                        <RevealRule
                          delay={cardDelay + 0.14}
                          className="w-8 h-[2px] bg-[#C5A46D] mx-auto my-2 transition-all duration-300 group-hover:w-14"
                        />
                        <RevealParagraph
                          delay={cardDelay + 0.18}
                          className="text-xs sm:text-[13px] font-medium text-[#5C656C] uppercase tracking-wider"
                        >
                          {stat.label}
                        </RevealParagraph>
                      </RevealCard>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Complete Product Mentions from Original Text */}
      <section className="py-16 bg-[#F5F3EF] border-b border-[#202C35]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10 space-y-2">
            <RevealLabel
              delay={0.04}
              className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C5A46D] block"
            >
              Handcrafted in India
            </RevealLabel>
            <RevealHeading
              as="h3"
              delay={0.12}
              className="font-heading text-2xl sm:text-3xl font-bold text-[#202C35]"
            >
              Every Product Crafted To Exacting Standards
            </RevealHeading>
            <RevealParagraph
              delay={0.2}
              className="text-sm sm:text-[15px] text-[#5C656C] font-normal leading-relaxed"
            >
              All items mentioned in our original heritage catalog are available at our Vadodara showrooms:
            </RevealParagraph>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3.5">
            {COMPANY_INFO.allProductOfferings.map((item, idx) => {
              const cardDelay = 0.06 + (idx % 6) * 0.06;
              return (
                <RevealCard
                  key={item}
                  delay={cardDelay}
                  className="group card-luxury-hover bg-[#FFFFFF] border border-[#202C35]/10 rounded-lg p-3.5 text-center hover:border-[#C5A46D] hover:shadow-[0_10px_24px_rgba(32,44,53,0.08)]"
                >
                  <RevealIcon delay={cardDelay + 0.06} className="mb-1.5">
                    <CheckCircle2 className="w-4 h-4 text-[#C5A46D] icon-luxury-motion group-hover:scale-115" />
                  </RevealIcon>
                  <RevealLabel
                    delay={cardDelay + 0.1}
                    className="text-xs font-semibold text-[#252525] group-hover:text-[#202C35] block tracking-wide"
                  >
                    {item}
                  </RevealLabel>
                </RevealCard>
              );
            })}
          </div>

          <RevealItem delay={0.28} y={10} className="mt-10 text-center">
            <Link
              to="/products"
              className="group/btn btn-luxury-motion inline-flex items-center gap-2 px-6 py-3.5 text-xs font-semibold tracking-wider uppercase text-[#FFFFFF] bg-[#202C35] hover:bg-[#C5A46D] hover:text-[#202C35] border border-[#202C35] hover:border-[#C5A46D] rounded-lg shadow-xs hover:shadow-[0_10px_24px_rgba(32,44,53,0.16)]"
            >
              <span>Explore The Product Showcase</span>
              <ArrowRight className="w-3.5 h-3.5 icon-luxury-motion group-hover/btn:translate-x-1" />
            </Link>
          </RevealItem>
        </div>
      </section>

      {/* Showroom Visit CTA - Deep Navy Blue */}
      <section className="py-16 bg-gradient-to-r from-[#172128] via-[#202C35] to-[#172128] text-[#F5F3EF]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <RevealLabel
            delay={0.04}
            className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C5A46D] block"
          >
            Visit Vadodara Showrooms
          </RevealLabel>
          <RevealHeading
            as="h3"
            delay={0.12}
            className="font-heading text-2xl sm:text-3xl font-bold text-[#FFFFFF]"
          >
            Experience Our Craftsmanship In Person
          </RevealHeading>
          <RevealParagraph
            delay={0.2}
            className="text-sm sm:text-[15px] text-[#B8C3CC] max-w-2xl mx-auto font-normal leading-[1.72]"
          >
            Visit our dual showrooms at Kothi Char Rasta and Harni Warasiya Ring Road in Vadodara to explore material swatches, customize designs, and consult directly with our furniture specialists.
          </RevealParagraph>
          <div className="pt-3 flex flex-wrap justify-center gap-4">
            <RevealItem delay={0.28} y={10}>
              <Link
                to="/branches"
                className="group/btn btn-luxury-motion inline-flex items-center gap-2 px-6 py-3.5 text-xs font-semibold tracking-wider uppercase text-[#202C35] bg-[#C5A46D] hover:bg-[#DEC498] hover:text-[#202C35] border border-[#C5A46D] hover:border-[#DEC498] rounded-lg shadow-xs hover:shadow-[0_10px_24px_rgba(197,164,109,0.28)]"
              >
                <span>View Branch Locations</span>
                <ChevronRight className="w-4 h-4 icon-luxury-motion group-hover/btn:translate-x-1" />
              </Link>
            </RevealItem>
            <RevealItem delay={0.34} y={10}>
              <Link
                to="/contact"
                className="btn-luxury-motion inline-flex items-center gap-2 px-6 py-3.5 text-xs font-semibold tracking-wider uppercase text-[#F5F3EF] bg-transparent hover:bg-[#283742] border border-[#C5A46D]/45 hover:border-[#C5A46D] rounded-lg"
              >
                <span>Request Consultation</span>
              </Link>
            </RevealItem>
          </div>
        </div>
      </section>
    </div>
  );
}
