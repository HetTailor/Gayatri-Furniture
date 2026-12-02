import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  Eye,
  MessageCircle,
  Home,
  ArrowRight
} from 'lucide-react';
import { WORKS, WorkItem } from '../data/furnitureData';
import LightboxModal from '../components/LightboxModal';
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

export default function WorksPage() {
  const [selectedWork, setSelectedWork] = useState<WorkItem | null>(null);

  const processPhases = [
    {
      label: 'Phase 01',
      title: 'Floor Plan & Living Consultation',
      description:
        'We analyze your available space, personal aesthetic, and ergonomic requirements to propose the ideal furniture layout.',
    },
    {
      label: 'Phase 02',
      title: 'Wood & Fabric Selection',
      description:
        'Choose from premium hardwoods, high-density foam, designer upholstery, and durable finishes built to last decades.',
    },
    {
      label: 'Phase 03',
      title: 'Master Craftsmanship & Installation',
      description:
        'Our in-house master carpenters craft each piece with precision and handle careful delivery and seamless setup at your residence.',
    },
  ];

  return (
    <div className="bg-[#F5F3EF]">
      {/* Header Banner - Premium Modern Office Furniture Photography */}
      <section className="relative overflow-hidden bg-[#202C35] text-[#F5F3EF] py-14 sm:py-20 border-b border-[#C5A46D]/25">
        <SectionBackdrop
          src={SECTION_BACKGROUNDS.worksBanner}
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
            <span className="font-phone-number">Turnkey Residential & Interior Projects</span>
          </RevealLabel>
          <RevealHeading
            as="h1"
            immediate
            delay={0.12}
            className="font-heading text-3xl sm:text-4xl md:text-[46px] font-bold tracking-[-0.015em] text-[#FFFFFF] leading-[1.16] drop-shadow-[0_2px_10px_rgba(16,24,31,0.75)]"
          >
            Our Works
          </RevealHeading>
          <RevealSubheading
            as="p"
            immediate
            delay={0.22}
            className="font-serif-luxury italic text-[#C5A46D] text-lg sm:text-[22px] mt-3 font-medium drop-shadow-[0_2px_8px_rgba(16,24,31,0.8)]"
          >
            "Making Houses Into Homes..."
          </RevealSubheading>
          <RevealBreadcrumb
            immediate
            delay={0.32}
            className="flex items-center justify-center gap-2 text-xs text-[#FFFFFF] mt-4 font-normal drop-shadow-[0_1px_6px_rgba(16,24,31,0.8)]"
          >
            <Link to="/" className="link-luxury-underline hover:text-[#C5A46D] transition-colors">Home</Link>
            <span className="text-[#C5A46D]/75">/</span>
            <span className="text-[#FFFFFF] font-medium">Our Works</span>
          </RevealBreadcrumb>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-2">
            <RevealLabel
              delay={0.04}
              className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C5A46D] block"
            >
              Home Design Portfolio
            </RevealLabel>
            <RevealHeading
              as="h2"
              delay={0.12}
              className="font-heading text-2xl sm:text-3xl font-bold text-[#202C35]"
            >
              Completed Interior & Furniture Projects
            </RevealHeading>
            <RevealParagraph
              delay={0.2}
              className="text-sm sm:text-[15px] text-[#5C656C] font-normal leading-relaxed"
            >
              Click any project photograph below to inspect high-resolution woodwork details and craftsmanship.
            </RevealParagraph>
          </div>

          {/* 6 Original Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {WORKS.map((work, index) => {
              const whatsappMessage = encodeURIComponent(
                `Hello Gayatri Furniture! I saw your project "${work.title}" in Our Works section and would like to discuss a similar interior design / furniture concept for my home.`
              );
              const colDelay = (index % 3) * 0.1;
              return (
                <RevealCard
                  key={work.id}
                  delay={colDelay}
                  className="group card-luxury-hover bg-[#FFFFFF] rounded-2xl overflow-hidden border border-[#202C35]/10 shadow-xs hover:border-[#C5A46D] hover:shadow-[0_16px_38px_rgba(32,44,53,0.12)] flex flex-col"
                >
                  <RevealImage
                    delay={colDelay + 0.06}
                    className="relative aspect-[4/3] bg-[#F5F3EF] overflow-hidden cursor-pointer"
                    onClick={() => setSelectedWork(work)}
                  >
                    <img
                      src={work.image}
                      alt={work.alt}
                      className="card-hover-img w-full h-full object-cover"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-[#202C35]/45 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedWork(work);
                        }}
                        className="btn-luxury-motion px-4 py-2 bg-[#FFFFFF] text-[#202C35] border border-[#C5A46D] rounded-lg text-xs font-semibold shadow-md flex items-center gap-1.5 hover:bg-[#C5A46D] hover:text-[#202C35]"
                      >
                        <Eye className="w-4 h-4" />
                        <span>Enlarge Photograph</span>
                      </button>
                    </div>
                    <RevealLabel
                      as="div"
                      delay={colDelay + 0.12}
                      className="absolute top-3 left-3 bg-[#202C35]/90 backdrop-blur-xs text-[#C5A46D] text-[10px] font-semibold uppercase tracking-[0.14em] px-2.5 py-1 rounded border border-[#2E3E4A]"
                    >
                      Project <span className="font-phone-number font-bold">#{index + 1}</span> · {work.category}
                    </RevealLabel>
                  </RevealImage>

                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <RevealLabel
                        as="div"
                        delay={colDelay + 0.14}
                        className="flex items-center gap-1.5 text-xs text-[#AD8C54] font-semibold tracking-wide uppercase mb-1"
                      >
                        <RevealIcon delay={colDelay + 0.16}>
                          <Home className="w-3.5 h-3.5 text-[#C5A46D]" />
                        </RevealIcon>
                        <span>{work.category}</span>
                      </RevealLabel>
                      <RevealHeading
                        as="h3"
                        delay={colDelay + 0.18}
                        className="font-heading text-lg font-bold text-[#202C35] group-hover:text-[#AD8C54] transition-colors leading-snug"
                      >
                        {work.title}
                      </RevealHeading>
                      <RevealParagraph
                        delay={colDelay + 0.24}
                        className="text-[13.5px] text-[#252525]/80 mt-1.5 leading-[1.68] font-normal"
                      >
                        Custom built-in furniture, modern paneling, and curated furnishings handcrafted for residential clients in Vadodara.
                      </RevealParagraph>
                    </div>

                    <RevealItem
                      delay={colDelay + 0.28}
                      y={8}
                      className="mt-6 pt-4 border-t border-[#202C35]/10 flex items-center justify-between gap-3"
                    >
                      <button
                        onClick={() => setSelectedWork(work)}
                        className="group/det link-luxury-underline inline-flex items-center gap-1 text-xs font-semibold text-[#252525]/75 hover:text-[#202C35] transition-colors"
                      >
                        <Eye className="w-3.5 h-3.5 text-[#C5A46D] icon-luxury-motion group-hover/det:scale-110" />
                        <span>View Details</span>
                      </button>

                      <a
                        href={`https://wa.me/918320040689?text=${whatsappMessage}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/wa btn-luxury-motion inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#202C35] bg-[#F5F3EF] hover:bg-[#202C35] hover:text-[#FFFFFF] border border-[#C5A46D]/45 hover:border-[#202C35] rounded-lg"
                      >
                        <MessageCircle className="w-3.5 h-3.5 text-[#C5A46D] icon-luxury-motion group-hover/wa:scale-110" />
                        <span>Inquire Design</span>
                      </a>
                    </RevealItem>
                  </div>
                </RevealCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interior Service Process */}
      <section className="py-16 bg-[#FFFFFF] border-t border-[#202C35]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {processPhases.map((phase, idx) => {
              const cardDelay = 0.08 + idx * 0.12;
              return (
                <RevealCard
                  key={phase.label}
                  delay={cardDelay}
                  className="group card-luxury-hover p-7 bg-[#F5F3EF] rounded-xl border border-[#202C35]/10 hover:border-[#C5A46D] hover:shadow-[0_14px_34px_rgba(32,44,53,0.09)]"
                >
                  <RevealLabel
                    delay={cardDelay + 0.06}
                    className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C5A46D] block mb-2 font-phone-number"
                  >
                    {phase.label}
                  </RevealLabel>
                  <RevealHeading
                    as="h3"
                    delay={cardDelay + 0.12}
                    className="font-heading text-lg font-bold text-[#202C35] group-hover:text-[#AD8C54] transition-colors mb-2"
                  >
                    {phase.title}
                  </RevealHeading>
                  <RevealParagraph
                    delay={cardDelay + 0.18}
                    className="text-[13.5px] text-[#252525]/80 leading-[1.7] font-normal"
                  >
                    {phase.description}
                  </RevealParagraph>
                </RevealCard>
              );
            })}
          </div>

          <RevealCard
            delay={0.14}
            className="mt-12 bg-[#202C35] border border-[#C5A46D]/40 rounded-2xl p-8 sm:p-10 text-center max-w-3xl mx-auto shadow-[0_16px_40px_rgba(32,44,53,0.16)]"
          >
            <RevealHeading
              as="h3"
              delay={0.2}
              className="font-heading text-xl sm:text-2xl font-bold text-[#FFFFFF]"
            >
              Ready to Transform Your Home?
            </RevealHeading>
            <RevealParagraph
              delay={0.26}
              className="text-sm sm:text-[15px] text-[#B8C3CC] mt-2 max-w-xl mx-auto font-normal leading-[1.72]"
            >
              Schedule a one-on-one session with our master craftsmen or visit either showroom in Vadodara.
            </RevealParagraph>
            <RevealItem delay={0.34} y={10} className="mt-6 flex justify-center gap-3">
              <Link
                to="/contact"
                className="group/btn btn-luxury-motion inline-flex items-center gap-2 px-6 py-3.5 text-xs font-semibold tracking-wider uppercase text-[#202C35] bg-[#C5A46D] hover:bg-[#DEC498] hover:text-[#202C35] border border-[#C5A46D] hover:border-[#DEC498] rounded-lg shadow-xs hover:shadow-[0_10px_24px_rgba(197,164,109,0.28)]"
              >
                <span>Book Free Consultation</span>
                <ArrowRight className="w-3.5 h-3.5 icon-luxury-motion group-hover/btn:translate-x-1" />
              </Link>
            </RevealItem>
          </RevealCard>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedWork && (
        <LightboxModal
          isOpen={true}
          onClose={() => setSelectedWork(null)}
          image={selectedWork.image}
          title={selectedWork.title}
          category={selectedWork.category}
          alt={selectedWork.alt}
        />
      )}
    </div>
  );
}
