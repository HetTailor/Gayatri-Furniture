import React from 'react';
import { Link } from 'react-router-dom';
import {
  MapPin,
  Phone,
  MessageCircle,
  Clock,
  Sparkles,
  Navigation,
  CheckCircle2,
  Building,
  Store
} from 'lucide-react';
import { BRANCHES } from '../data/furnitureData';
import SectionBackdrop from '../components/SectionBackdrop';
import { SECTION_BACKGROUNDS } from '../data/sectionBackgrounds';
import {
  RevealLabel,
  RevealHeading,
  RevealSubheading,
  RevealParagraph,
  RevealBreadcrumb,
  RevealCard,
  RevealImage,
  RevealIcon,
  RevealItem,
} from '../components/MotionPrimitives';

export default function BranchesPage() {
  const branch1Specs = [
    'Luxury Living Room Sofas & Recliners',
    'Master Double Beds & Custom Wardrobes',
    'Custom Dining Tables & Modular Sets',
    'Interior Consultation with In-house Designers',
  ];

  const branch2Specs = [
    'Best Dealer for Kurl-On Mattress in Vadodara',
    'Bulk Orders of Corporate Office Furniture',
    'Office Tables, Ergonomic Chairs & Conference Sets',
    'Cupboards, Study Tables & Dressing Tables',
  ];

  return (
    <div className="bg-[#F5F3EF]">
      {/* Header Banner - Luxury Furniture Showroom Interior Photography */}
      <section className="relative overflow-hidden bg-[#202C35] text-[#F5F3EF] py-14 sm:py-20 border-b border-[#C5A46D]/25">
        <SectionBackdrop
          src={SECTION_BACKGROUNDS.branchesBanner}
          tone="banner-navy"
          priority
          positionClassName="object-center"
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
            <span className="font-phone-number">Two Prime Showrooms in Vadodara, Gujarat</span>
          </RevealLabel>
          <RevealHeading
            as="h1"
            immediate
            delay={0.12}
            className="font-heading text-3xl sm:text-4xl md:text-[46px] font-bold tracking-[-0.015em] text-[#FFFFFF] leading-[1.16] drop-shadow-[0_2px_10px_rgba(16,24,31,0.75)]"
          >
            Our Branches
          </RevealHeading>
          <RevealSubheading
            as="p"
            immediate
            delay={0.22}
            className="font-serif-luxury italic text-[#C5A46D] text-lg sm:text-[22px] mt-3 font-medium drop-shadow-[0_2px_8px_rgba(16,24,31,0.8)]"
          >
            Visit Our Showrooms For Luxury Furniture & Kurl-On Mattresses
          </RevealSubheading>
          <RevealBreadcrumb
            immediate
            delay={0.32}
            className="flex items-center justify-center gap-2 text-xs text-[#FFFFFF] mt-4 font-normal drop-shadow-[0_1px_6px_rgba(16,24,31,0.8)]"
          >
            <Link to="/" className="link-luxury-underline hover:text-[#C5A46D] transition-colors">Home</Link>
            <span className="text-[#C5A46D]/75">/</span>
            <span className="text-[#FFFFFF] font-medium">Our Branches</span>
          </RevealBreadcrumb>
        </div>
      </section>

      {/* Main Branches Detail Section */}
      <section className="py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Branch 1: Gayatri Furniture */}
          <RevealCard
            delay={0.06}
            className="card-luxury-hover bg-[#FFFFFF] rounded-2xl border border-[#202C35]/12 hover:border-[#C5A46D]/70 overflow-hidden shadow-xs hover:shadow-[0_18px_42px_rgba(32,44,53,0.12)]"
          >
            <div className="p-6 sm:p-8 border-b border-[#2E3E4A] bg-[#202C35]">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <RevealLabel
                    as="div"
                    delay={0.1}
                    className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C5A46D]"
                  >
                    <RevealIcon delay={0.12}>
                      <Store className="w-4 h-4 text-[#C5A46D]" />
                    </RevealIcon>
                    <span className="font-phone-number">Flagship Luxury Showroom · Since 1993</span>
                  </RevealLabel>
                  <RevealHeading
                    as="h2"
                    delay={0.16}
                    className="font-heading text-2xl sm:text-3xl font-bold text-[#FFFFFF] mt-1 uppercase tracking-tight"
                  >
                    Gayatri Furniture
                  </RevealHeading>
                </div>

                <div className="flex items-center gap-3">
                  <RevealItem delay={0.22} y={8}>
                    <a
                      href={BRANCHES[0].mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/btn btn-luxury-motion inline-flex items-center gap-1.5 px-4.5 py-2.5 text-xs font-semibold tracking-wider uppercase text-[#202C35] bg-[#C5A46D] hover:bg-[#DEC498] hover:text-[#202C35] border border-[#C5A46D] hover:border-[#DEC498] rounded-lg shadow-xs hover:shadow-[0_8px_20px_rgba(197,164,109,0.28)]"
                    >
                      <Navigation className="w-3.5 h-3.5 icon-luxury-motion group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                      <span>Visit Now</span>
                    </a>
                  </RevealItem>
                  <RevealItem delay={0.28} y={8}>
                    <a
                      href={`tel:${BRANCHES[0].phoneRaw}`}
                      className="group/btn btn-luxury-motion inline-flex items-center gap-1.5 px-4.5 py-2.5 text-xs font-semibold tracking-wider uppercase text-[#F5F3EF] bg-[#172128] border border-[#C5A46D]/45 hover:bg-[#283742] hover:border-[#C5A46D] rounded-lg"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#C5A46D] icon-luxury-motion group-hover/btn:scale-110" />
                      <span>Call Showroom</span>
                    </a>
                  </RevealItem>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#202C35]/10">
              {/* Branch Details Column */}
              <div className="lg:col-span-5 p-6 sm:p-8 space-y-6">
                <div>
                  <RevealLabel
                    delay={0.14}
                    className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5C656C] block mb-1"
                  >
                    Showroom Address
                  </RevealLabel>
                  <RevealItem delay={0.2} y={10}>
                    <a
                      href={BRANCHES[0].mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/addr flex items-start gap-2.5 text-sm sm:text-base font-medium text-[#252525] hover:text-[#AD8C54] transition-colors leading-relaxed"
                    >
                      <MapPin className="w-5 h-5 text-[#C5A46D] shrink-0 mt-0.5 icon-luxury-motion group-hover/addr:-translate-y-0.5" />
                      <span>{BRANCHES[0].address}</span>
                    </a>
                  </RevealItem>
                </div>

                <div className="space-y-3 pt-3 border-t border-[#202C35]/10">
                  <RevealLabel
                    delay={0.22}
                    className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5C656C] block"
                  >
                    Contact & WhatsApp
                  </RevealLabel>

                  <RevealItem delay={0.26} y={8} className="group/ph flex items-center gap-3 text-sm">
                    <Phone className="w-4 h-4 text-[#C5A46D] icon-luxury-motion group-hover/ph:scale-110" />
                    <a
                      href={`tel:${BRANCHES[0].phoneRaw}`}
                      className="link-luxury-underline font-phone-number font-bold text-base text-[#202C35] hover:text-[#AD8C54] tracking-wide transition-colors"
                    >
                      {BRANCHES[0].phone}
                    </a>
                  </RevealItem>

                  <RevealItem delay={0.32} y={8} className="group/wa flex items-center gap-3 text-sm">
                    <MessageCircle className="w-4 h-4 text-[#C5A46D] icon-luxury-motion group-hover/wa:scale-110" />
                    <a
                      href={BRANCHES[0].whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-luxury-underline font-phone-number font-medium text-[#252525] hover:text-[#AD8C54] transition-colors"
                    >
                      {BRANCHES[0].whatsapp} <span className="text-xs text-[#5C656C] ml-1">(WhatsApp Direct)</span>
                    </a>
                  </RevealItem>
                </div>

                <div className="pt-3 border-t border-[#202C35]/10 space-y-2">
                  <RevealLabel
                    delay={0.34}
                    className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5C656C] block"
                  >
                    Specializations at this Branch
                  </RevealLabel>
                  <ul className="text-[13px] text-[#252525]/85 space-y-2 font-normal">
                    {branch1Specs.map((spec, idx) => (
                      <RevealItem
                        as="li"
                        key={spec}
                        delay={0.38 + idx * 0.05}
                        y={8}
                        className="group/li flex items-center gap-2"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#C5A46D] shrink-0 icon-luxury-motion group-hover/li:scale-115" />
                        <span>{spec}</span>
                      </RevealItem>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Embedded Google Map */}
              <RevealImage delay={0.22} className="lg:col-span-7 bg-[#F5F3EF] min-h-[360px] relative">
                <iframe
                  src={BRANCHES[0].embedMapUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0, minHeight: '380px' }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Gayatri Furniture Google Map Location"
                  className="w-full h-full"
                />
              </RevealImage>
            </div>
          </RevealCard>

          {/* Branch 2: Gayatri Sales */}
          <RevealCard
            delay={0.08}
            className="card-luxury-hover bg-[#FFFFFF] rounded-2xl border border-[#202C35]/12 hover:border-[#C5A46D]/70 overflow-hidden shadow-xs hover:shadow-[0_18px_42px_rgba(32,44,53,0.12)]"
          >
            <div className="p-6 sm:p-8 border-b border-[#2E3E4A] bg-[#202C35]">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <RevealLabel
                    as="div"
                    delay={0.12}
                    className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C5A46D]"
                  >
                    <RevealIcon delay={0.14}>
                      <Building className="w-4 h-4 text-[#C5A46D]" />
                    </RevealIcon>
                    <span className="font-phone-number">Retail Branch & Authorized Kurl-On Mattress Center</span>
                  </RevealLabel>
                  <RevealHeading
                    as="h2"
                    delay={0.18}
                    className="font-heading text-2xl sm:text-3xl font-bold text-[#FFFFFF] mt-1 uppercase tracking-tight"
                  >
                    Gayatri Sales
                  </RevealHeading>
                </div>

                <div className="flex items-center gap-3">
                  <RevealItem delay={0.24} y={8}>
                    <a
                      href={BRANCHES[1].mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/btn btn-luxury-motion inline-flex items-center gap-1.5 px-4.5 py-2.5 text-xs font-semibold tracking-wider uppercase text-[#202C35] bg-[#C5A46D] hover:bg-[#DEC498] hover:text-[#202C35] border border-[#C5A46D] hover:border-[#DEC498] rounded-lg shadow-xs hover:shadow-[0_8px_20px_rgba(197,164,109,0.28)]"
                    >
                      <Navigation className="w-3.5 h-3.5 icon-luxury-motion group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                      <span>Visit Now</span>
                    </a>
                  </RevealItem>
                  <RevealItem delay={0.3} y={8}>
                    <a
                      href={`tel:${BRANCHES[1].phoneRaw}`}
                      className="group/btn btn-luxury-motion inline-flex items-center gap-1.5 px-4.5 py-2.5 text-xs font-semibold tracking-wider uppercase text-[#F5F3EF] bg-[#172128] border border-[#C5A46D]/45 hover:bg-[#283742] hover:border-[#C5A46D] rounded-lg"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#C5A46D] icon-luxury-motion group-hover/btn:scale-110" />
                      <span>Call Showroom</span>
                    </a>
                  </RevealItem>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#202C35]/10">
              {/* Branch Details Column */}
              <div className="lg:col-span-5 p-6 sm:p-8 space-y-6">
                <div>
                  <RevealLabel
                    delay={0.14}
                    className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5C656C] block mb-1"
                  >
                    Showroom Address
                  </RevealLabel>
                  <RevealItem delay={0.2} y={10}>
                    <a
                      href={BRANCHES[1].mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/addr flex items-start gap-2.5 text-sm sm:text-base font-medium text-[#252525] hover:text-[#AD8C54] transition-colors leading-relaxed"
                    >
                      <MapPin className="w-5 h-5 text-[#C5A46D] shrink-0 mt-0.5 icon-luxury-motion group-hover/addr:-translate-y-0.5" />
                      <span>{BRANCHES[1].address}</span>
                    </a>
                  </RevealItem>
                </div>

                <div className="space-y-3 pt-3 border-t border-[#202C35]/10">
                  <RevealLabel
                    delay={0.22}
                    className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5C656C] block"
                  >
                    Contact & WhatsApp
                  </RevealLabel>

                  <RevealItem delay={0.26} y={8} className="group/ph flex items-center gap-3 text-sm">
                    <Phone className="w-4 h-4 text-[#C5A46D] icon-luxury-motion group-hover/ph:scale-110" />
                    <a
                      href={`tel:${BRANCHES[1].phoneRaw}`}
                      className="link-luxury-underline font-phone-number font-bold text-base text-[#202C35] hover:text-[#AD8C54] tracking-wide transition-colors"
                    >
                      {BRANCHES[1].phone}
                    </a>
                  </RevealItem>

                  <RevealItem delay={0.32} y={8} className="group/wa flex items-center gap-3 text-sm">
                    <MessageCircle className="w-4 h-4 text-[#C5A46D] icon-luxury-motion group-hover/wa:scale-110" />
                    <a
                      href={BRANCHES[1].whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-luxury-underline font-phone-number font-medium text-[#252525] hover:text-[#AD8C54] transition-colors"
                    >
                      {BRANCHES[1].whatsapp} <span className="text-xs text-[#5C656C] ml-1">(WhatsApp Direct)</span>
                    </a>
                  </RevealItem>
                </div>

                <div className="pt-3 border-t border-[#202C35]/10 space-y-2">
                  <RevealLabel
                    delay={0.34}
                    className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5C656C] block"
                  >
                    Specializations at this Branch
                  </RevealLabel>
                  <ul className="text-[13px] text-[#252525]/85 space-y-2 font-normal">
                    {branch2Specs.map((spec, idx) => (
                      <RevealItem
                        as="li"
                        key={spec}
                        delay={0.38 + idx * 0.05}
                        y={8}
                        className="group/li flex items-center gap-2"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#C5A46D] shrink-0 icon-luxury-motion group-hover/li:scale-115" />
                        <span>{spec}</span>
                      </RevealItem>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Embedded Google Map */}
              <RevealImage delay={0.22} className="lg:col-span-7 bg-[#F5F3EF] min-h-[360px] relative">
                <iframe
                  src={BRANCHES[1].embedMapUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0, minHeight: '380px' }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Gayatri Sales Google Map Location"
                  className="w-full h-full"
                />
              </RevealImage>
            </div>
          </RevealCard>
        </div>
      </section>

      {/* Helpful Visiting Info - Pure White Canvas with Warm Ivory Cards */}
      <section className="py-14 bg-[#FFFFFF] border-t border-[#202C35]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <RevealCard
              delay={0.08}
              className="group card-luxury-hover p-7 rounded-xl bg-[#F5F3EF] border border-[#202C35]/10 hover:border-[#C5A46D] hover:shadow-[0_14px_34px_rgba(32,44,53,0.09)]"
            >
              <RevealIcon delay={0.14} className="mb-2.5">
                <Clock className="w-6 h-6 text-[#C5A46D] icon-luxury-motion group-hover:scale-110" />
              </RevealIcon>
              <RevealHeading as="h4" delay={0.18} className="font-heading text-base font-bold text-[#202C35]">
                Showroom Timings
              </RevealHeading>
              <RevealParagraph delay={0.24} className="text-[13.5px] text-[#252525]/80 mt-1.5 font-normal leading-relaxed">
                Open Daily: <span className="font-phone-number font-semibold text-[#202C35]">10:00 AM – 8:30 PM</span><br />(Walk-ins & Appointments Welcome)
              </RevealParagraph>
            </RevealCard>

            <RevealCard
              delay={0.2}
              className="group card-luxury-hover p-7 rounded-xl bg-[#F5F3EF] border border-[#202C35]/10 hover:border-[#C5A46D] hover:shadow-[0_14px_34px_rgba(32,44,53,0.09)]"
            >
              <RevealIcon delay={0.26} className="mb-2.5">
                <Phone className="w-6 h-6 text-[#C5A46D] icon-luxury-motion group-hover:scale-110" />
              </RevealIcon>
              <RevealHeading as="h4" delay={0.3} className="font-heading text-base font-bold text-[#202C35]">
                Immediate Phone Support
              </RevealHeading>
              <RevealParagraph delay={0.36} className="text-[13.5px] text-[#252525]/80 mt-1.5 font-normal leading-relaxed">
                Kothi: <span className="font-phone-number font-semibold text-[#202C35]">+91 83200 40689</span><br />
                Harni Ring Rd: <span className="font-phone-number font-semibold text-[#202C35]">+91 90334 81337</span>
              </RevealParagraph>
            </RevealCard>

            <RevealCard
              delay={0.32}
              className="group card-luxury-hover p-7 rounded-xl bg-[#F5F3EF] border border-[#202C35]/10 hover:border-[#C5A46D] hover:shadow-[0_14px_34px_rgba(32,44,53,0.09)]"
            >
              <RevealIcon delay={0.38} className="mb-2.5">
                <MessageCircle className="w-6 h-6 text-[#C5A46D] icon-luxury-motion group-hover:scale-110" />
              </RevealIcon>
              <RevealHeading as="h4" delay={0.42} className="font-heading text-base font-bold text-[#202C35]">
                Instant WhatsApp Catalog
              </RevealHeading>
              <RevealParagraph delay={0.48} className="text-[13.5px] text-[#252525]/80 mt-1.5 font-normal leading-relaxed">
                Message us with photos or measurements for immediate estimates.
              </RevealParagraph>
            </RevealCard>
          </div>
        </div>
      </section>
    </div>
  );
}
