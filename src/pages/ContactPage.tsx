import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  Sparkles,
  Send,
  CheckCircle2
} from 'lucide-react';
import { COMPANY_INFO, BRANCHES } from '../data/furnitureData';
import SectionBackdrop from '../components/SectionBackdrop';
import { SECTION_BACKGROUNDS } from '../data/sectionBackgrounds';
import {
  LUXURY_EASE,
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

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate submission with immediate user feedback
    setTimeout(() => {
      setIsSubmitting(false);
      setFormSubmitted(true);
    }, 600);
  };

  const handleWhatsAppSubmit = () => {
    if (!formData.name && !formData.message) {
      const defaultMsg = encodeURIComponent(
        'Hello Gayatri Furniture! I would like to schedule a furniture consultation.'
      );
      window.open(`https://wa.me/918320040689?text=${defaultMsg}`, '_blank');
      return;
    }
    const msg = encodeURIComponent(
      `Hello Gayatri Furniture! My name is ${formData.name || 'Valued Client'}.\nSubject: ${formData.subject || 'Consultation'}\nEmail: ${formData.email || 'N/A'}\nMessage: ${formData.message}`
    );
    window.open(`https://wa.me/918320040689?text=${msg}`, '_blank');
  };

  return (
    <div className="bg-[#F5F3EF]">
      {/* Header Banner - Premium Modular Kitchen Interior Photography */}
      <section className="relative overflow-hidden bg-[#202C35] text-[#F5F3EF] py-14 sm:py-20 border-b border-[#C5A46D]/25">
        <SectionBackdrop
          src={SECTION_BACKGROUNDS.contactBanner}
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
            <span className="font-phone-number">We Are Here To Help You Furnish Your Dream Home</span>
          </RevealLabel>
          <RevealHeading
            as="h1"
            immediate
            delay={0.12}
            className="font-heading text-3xl sm:text-4xl md:text-[46px] font-bold tracking-[-0.015em] text-[#FFFFFF] leading-[1.16] drop-shadow-[0_2px_10px_rgba(16,24,31,0.75)]"
          >
            Contact Us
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
            <span className="text-[#FFFFFF] font-medium">Contact Us</span>
          </RevealBreadcrumb>
        </div>
      </section>

      {/* Main Content Area */}
      <section className="py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Column: Original Contact Info */}
            <div className="lg:col-span-5 space-y-7">
              <div>
                <RevealLabel
                  delay={0.04}
                  className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C5A46D] block mb-1"
                >
                  Get In Touch
                </RevealLabel>
                <RevealHeading
                  as="h2"
                  delay={0.1}
                  className="font-heading text-2xl sm:text-3xl font-bold text-[#202C35]"
                >
                  Contact Info
                </RevealHeading>
                <RevealParagraph
                  delay={0.18}
                  className="text-sm text-[#5C656C] mt-2 font-normal leading-[1.7]"
                >
                  Have questions about our designs, custom orders, or bulk office furniture? Reach out directly or visit our showrooms in Vadodara.
                </RevealParagraph>
              </div>

              {/* Branch 1 Card */}
              <RevealCard
                delay={0.14}
                className="group card-luxury-hover bg-[#FFFFFF] rounded-xl border border-[#202C35]/12 p-6 shadow-xs space-y-3 hover:border-[#C5A46D] hover:shadow-[0_14px_34px_rgba(32,44,53,0.09)]"
              >
                <div className="flex items-center justify-between">
                  <RevealHeading
                    as="h3"
                    delay={0.2}
                    className="font-heading font-bold text-[#202C35] text-base uppercase tracking-tight"
                  >
                    Gayatri Furniture
                  </RevealHeading>
                  <RevealLabel
                    delay={0.24}
                    className="text-[11px] font-semibold text-[#202C35] bg-[#F5F3EF] border border-[#C5A46D]/40 px-2.5 py-0.5 rounded-full"
                  >
                    Kothi Char Rasta
                  </RevealLabel>
                </div>

                <RevealItem delay={0.28} y={8}>
                  <a
                    href={BRANCHES[0].mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/addr flex items-start gap-2.5 text-xs text-[#252525]/80 hover:text-[#AD8C54] transition-colors leading-relaxed"
                  >
                    <MapPin className="w-4 h-4 text-[#C5A46D] shrink-0 mt-0.5 icon-luxury-motion group-hover/addr:-translate-y-0.5" />
                    <span>{BRANCHES[0].address}</span>
                  </a>
                </RevealItem>

                <RevealItem delay={0.32} y={8} className="flex items-center gap-3 pt-1 text-xs">
                  <Phone className="w-3.5 h-3.5 text-[#C5A46D] shrink-0" />
                  <a
                    href={`tel:${BRANCHES[0].phoneRaw}`}
                    className="link-luxury-underline font-phone-number font-bold text-[#202C35] hover:text-[#AD8C54] tracking-wide transition-colors"
                  >
                    {BRANCHES[0].phone}
                  </a>
                  <span className="text-[#202C35]/20">|</span>
                  <MessageCircle className="w-3.5 h-3.5 text-[#C5A46D] shrink-0" />
                  <a
                    href={BRANCHES[0].whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-luxury-underline font-phone-number font-medium text-[#252525] hover:text-[#AD8C54] transition-colors"
                  >
                    WhatsApp Chat
                  </a>
                </RevealItem>
              </RevealCard>

              {/* Branch 2 Card */}
              <RevealCard
                delay={0.22}
                className="group card-luxury-hover bg-[#FFFFFF] rounded-xl border border-[#202C35]/12 p-6 shadow-xs space-y-3 hover:border-[#C5A46D] hover:shadow-[0_14px_34px_rgba(32,44,53,0.09)]"
              >
                <div className="flex items-center justify-between">
                  <RevealHeading
                    as="h3"
                    delay={0.28}
                    className="font-heading font-bold text-[#202C35] text-base uppercase tracking-tight"
                  >
                    Gayatri Sales
                  </RevealHeading>
                  <RevealLabel
                    delay={0.32}
                    className="text-[11px] font-semibold text-[#202C35] bg-[#F5F3EF] border border-[#C5A46D]/40 px-2.5 py-0.5 rounded-full"
                  >
                    Harni Warasiya Ring Rd
                  </RevealLabel>
                </div>

                <RevealItem delay={0.36} y={8}>
                  <a
                    href={BRANCHES[1].mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/addr flex items-start gap-2.5 text-xs text-[#252525]/80 hover:text-[#AD8C54] transition-colors leading-relaxed"
                  >
                    <MapPin className="w-4 h-4 text-[#C5A46D] shrink-0 mt-0.5 icon-luxury-motion group-hover/addr:-translate-y-0.5" />
                    <span>{BRANCHES[1].address}</span>
                  </a>
                </RevealItem>

                <RevealItem delay={0.4} y={8} className="flex items-center gap-3 pt-1 text-xs">
                  <Phone className="w-3.5 h-3.5 text-[#C5A46D] shrink-0" />
                  <a
                    href={`tel:${BRANCHES[1].phoneRaw}`}
                    className="link-luxury-underline font-phone-number font-bold text-[#202C35] hover:text-[#AD8C54] tracking-wide transition-colors"
                  >
                    {BRANCHES[1].phone}
                  </a>
                  <span className="text-[#202C35]/20">|</span>
                  <MessageCircle className="w-3.5 h-3.5 text-[#C5A46D] shrink-0" />
                  <a
                    href={BRANCHES[1].whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-luxury-underline font-phone-number font-medium text-[#252525] hover:text-[#AD8C54] transition-colors"
                  >
                    WhatsApp Chat
                  </a>
                </RevealItem>
              </RevealCard>

              {/* Email & Dealership Banner */}
              <RevealCard
                delay={0.3}
                className="group card-luxury-hover bg-[#202C35] rounded-xl border border-[#2E3E4A] hover:border-[#C5A46D] p-6 shadow-[0_10px_28px_rgba(32,44,53,0.14)] hover:shadow-[0_16px_38px_rgba(32,44,53,0.22)] space-y-4"
              >
                <RevealItem delay={0.34} y={8} className="flex items-center gap-3 text-xs">
                  <Mail className="w-4 h-4 text-[#C5A46D] shrink-0" />
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="link-luxury-underline font-medium text-[#F5F3EF] hover:text-[#C5A46D] break-all transition-colors"
                  >
                    {COMPANY_INFO.email}
                  </a>
                </RevealItem>

                <div className="pt-3 border-t border-[#2E3E4A] flex items-center gap-3.5">
                  <RevealImage
                    delay={0.38}
                    className="shrink-0 overflow-hidden rounded"
                  >
                    <img
                      src={COMPANY_INFO.dealershipLogo}
                      alt="Dealership Logo"
                      className="card-hover-img h-9 w-auto object-contain shrink-0 border border-[#C5A46D]/30 rounded p-1 bg-[#FFFFFF]"
                    />
                  </RevealImage>
                  <div>
                    <RevealHeading
                      as="h4"
                      delay={0.42}
                      className="text-xs font-bold text-[#FFFFFF] leading-tight"
                    >
                      {COMPANY_INFO.dealershipTitle}
                    </RevealHeading>
                    <RevealParagraph
                      delay={0.46}
                      className="text-xs text-[#B8C3CC] mt-0.5 font-normal"
                    >
                      Authentic Kurl-On Mattresses with Factory Warranty
                    </RevealParagraph>
                  </div>
                </div>
              </RevealCard>
            </div>

            {/* Right Column: Original Consultation Form */}
            <div className="lg:col-span-7">
              <RevealCard
                delay={0.12}
                className="bg-[#FFFFFF] rounded-2xl border border-[#202C35]/12 p-8 sm:p-10 shadow-[0_12px_36px_rgba(32,44,53,0.07)]"
              >
                <div className="mb-8">
                  <RevealLabel
                    delay={0.16}
                    className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C5A46D] block mb-1"
                  >
                    Free Expert Design Advice
                  </RevealLabel>
                  <RevealHeading
                    as="h2"
                    delay={0.22}
                    className="font-heading text-2xl sm:text-3xl font-bold text-[#202C35] uppercase tracking-tight"
                  >
                    CONSULT NOW!
                  </RevealHeading>
                  <RevealParagraph
                    delay={0.28}
                    className="text-sm text-[#5C656C] mt-2 font-normal leading-[1.7]"
                  >
                    Send us your requirements or inquiry. We will get back to you promptly with recommendations, material options, and estimates.
                  </RevealParagraph>
                </div>

                {formSubmitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.96, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 0.45, ease: LUXURY_EASE }}
                    className="p-8 bg-[#F5F3EF] border border-[#C5A46D]/50 rounded-xl text-center space-y-4"
                  >
                    <CheckCircle2 className="w-12 h-12 text-[#C5A46D] mx-auto" />
                    <div>
                      <h3 className="font-heading text-lg font-bold text-[#202C35]">
                        Message Sent Successfully!
                      </h3>
                      <p className="text-[13.5px] text-[#252525]/80 mt-1 max-w-md mx-auto font-normal leading-relaxed">
                        Thank you, <span className="font-semibold text-[#202C35]">{formData.name}</span>! Your consultation request has been received. Our team will contact you at <span className="font-semibold text-[#202C35]">{formData.email}</span> shortly.
                      </p>
                    </div>

                    <div className="pt-4 flex flex-wrap justify-center gap-3">
                      <button
                        onClick={handleWhatsAppSubmit}
                        className="group/btn btn-luxury-motion inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold tracking-wider uppercase text-[#202C35] bg-[#C5A46D] hover:bg-[#AD8C54] hover:text-[#FFFFFF] rounded-lg"
                      >
                        <MessageCircle className="w-4 h-4 icon-luxury-motion group-hover/btn:scale-110" />
                        <span>Also Send to WhatsApp</span>
                      </button>
                      <button
                        onClick={() => {
                          setFormSubmitted(false);
                          setFormData({ name: '', email: '', subject: '', message: '' });
                        }}
                        className="btn-luxury-motion inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold tracking-wider uppercase text-[#202C35] bg-[#FFFFFF] border border-[#C5A46D]/50 hover:bg-[#ECE8E0] rounded-lg"
                      >
                        <span>Send Another Message</span>
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="signin-form space-y-5">
                    {/* Your Name */}
                    <RevealItem delay={0.3} y={10}>
                      <label htmlFor="w3lName" className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#202C35] mb-1.5">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        id="w3lName"
                        placeholder="Your Name*"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                        className="contact-input w-full px-4 py-3 bg-[#F5F3EF] border border-[#202C35]/15 rounded-xl text-sm text-[#252525] placeholder-[#5C656C] focus:bg-[#FFFFFF] focus:outline-none focus:ring-2 focus:ring-[#C5A46D] focus:border-[#C5A46D] transition-all shadow-2xs"
                      />
                    </RevealItem>

                    {/* Your Email */}
                    <RevealItem delay={0.35} y={10}>
                      <label htmlFor="w3lSender" className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#202C35] mb-1.5">
                        Your Email *
                      </label>
                      <input
                        type="email"
                        name="email"
                        id="w3lSender"
                        placeholder="Your Email*"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required
                        className="contact-input w-full px-4 py-3 bg-[#F5F3EF] border border-[#202C35]/15 rounded-xl text-sm text-[#252525] placeholder-[#5C656C] focus:bg-[#FFFFFF] focus:outline-none focus:ring-2 focus:ring-[#C5A46D] focus:border-[#C5A46D] transition-all shadow-2xs"
                      />
                    </RevealItem>

                    {/* Subject */}
                    <RevealItem delay={0.4} y={10}>
                      <label htmlFor="w3lSubect" className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#202C35] mb-1.5">
                        Subject *
                      </label>
                      <input
                        type="text"
                        name="subject"
                        id="w3lSubect"
                        placeholder="Subject*"
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        required
                        className="contact-input w-full px-4 py-3 bg-[#F5F3EF] border border-[#202C35]/15 rounded-xl text-sm text-[#252525] placeholder-[#5C656C] focus:bg-[#FFFFFF] focus:outline-none focus:ring-2 focus:ring-[#C5A46D] focus:border-[#C5A46D] transition-all shadow-2xs"
                      />
                    </RevealItem>

                    {/* Message */}
                    <RevealItem delay={0.45} y={10}>
                      <label htmlFor="w3lMessage" className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#202C35] mb-1.5">
                        Type your message here *
                      </label>
                      <textarea
                        name="message"
                        id="w3lMessage"
                        rows={4}
                        placeholder="Type your message here*"
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        required
                        className="w-full px-4 py-3 bg-[#F5F3EF] border border-[#202C35]/15 rounded-xl text-sm text-[#252525] placeholder-[#5C656C] focus:bg-[#FFFFFF] focus:outline-none focus:ring-2 focus:ring-[#C5A46D] focus:border-[#C5A46D] transition-all resize-y shadow-2xs"
                      />
                    </RevealItem>

                    {/* Action buttons with Luxury Styling */}
                    <RevealItem
                      delay={0.5}
                      y={10}
                      className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4"
                    >
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="group/btn btn-luxury-motion w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 text-xs font-semibold tracking-wider uppercase text-[#FFFFFF] bg-[#202C35] hover:bg-[#C5A46D] hover:text-[#202C35] border border-[#202C35] hover:border-[#C5A46D] rounded-xl shadow-xs hover:shadow-[0_10px_24px_rgba(32,44,53,0.16)] disabled:opacity-50"
                      >
                        {isSubmitting ? (
                          <span>Submitting...</span>
                        ) : (
                          <>
                            <span>Send Message</span>
                            <Send className="w-3.5 h-3.5 icon-luxury-motion group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={handleWhatsAppSubmit}
                        className="group/wa btn-luxury-motion w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 text-xs font-semibold tracking-wider uppercase text-[#202C35] bg-[#F5F3EF] hover:bg-[#ECE8E0] border border-[#C5A46D]/50 hover:border-[#C5A46D] rounded-xl"
                      >
                        <MessageCircle className="w-4 h-4 text-[#C5A46D] icon-luxury-motion group-hover/wa:scale-110" />
                        <span>Chat via WhatsApp Instead</span>
                      </button>
                    </RevealItem>
                  </form>
                )}
              </RevealCard>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
