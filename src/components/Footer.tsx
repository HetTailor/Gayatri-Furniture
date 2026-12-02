import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, MessageCircle, Instagram, Facebook, ArrowUpRight } from 'lucide-react';
import { COMPANY_INFO, BRANCHES, PRODUCT_CATEGORIES } from '../data/furnitureData';
import {
  RevealHeading,
  RevealLabel,
  RevealParagraph,
  RevealItem,
  RevealIcon,
} from './MotionPrimitives';

export default function Footer() {
  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/about', label: 'About Us' },
    { to: '/products', label: 'Our Products' },
    { to: '/works', label: 'Our Works' },
    { to: '/branches', label: 'Our Branches' },
    { to: '/contact', label: 'Contact Us' },
  ];

  const socialItems = [
    { href: COMPANY_INFO.socials.facebook, label: 'Facebook', icon: Facebook, external: false },
    { href: COMPANY_INFO.socials.email, label: 'Email', icon: Mail, external: false },
    { href: COMPANY_INFO.socials.instagram, label: 'Instagram', icon: Instagram, external: true },
    { href: 'https://wa.me/918320040689', label: 'WhatsApp', icon: MessageCircle, external: true },
  ];

  return (
    <footer className="bg-[#202C35] text-[#F5F3EF] border-t border-[#C5A46D]/30">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {/* Col 1: Brand & Identity */}
          <div className="space-y-4">
            <div>
              <RevealHeading
                as="h4"
                delay={0.04}
                className="font-heading text-xl font-bold tracking-tight text-[#FFFFFF] block"
              >
                GAYATRI FURNITURE
              </RevealHeading>
              <RevealLabel
                delay={0.1}
                className="text-[11px] text-[#C5A46D] font-medium tracking-[0.15em] uppercase block mt-1"
              >
                & Gayatri Sales Since 1993
              </RevealLabel>
            </div>
            <RevealParagraph
              delay={0.16}
              className="text-[13px] text-[#B8C3CC] leading-[1.7] font-normal"
            >
              “A One Stop Place For Luxury Furniture!” Bringing handcrafted excellence, timeless aesthetics, and ultimate comfort to your home decor in Vadodara, Gujarat.
            </RevealParagraph>
            <div className="pt-2">
              <RevealLabel
                delay={0.22}
                className="text-xs font-medium text-[#B8C3CC] block mb-2 tracking-wide uppercase"
              >
                Connect With Us
              </RevealLabel>
              <div className="flex items-center gap-2.5">
                {socialItems.map((social, idx) => {
                  const Icon = social.icon;
                  return (
                    <RevealIcon key={social.label} delay={0.26 + idx * 0.05}>
                      <a
                        href={social.href}
                        target={social.external ? '_blank' : undefined}
                        rel={social.external ? 'noopener noreferrer' : undefined}
                        className="group/soc btn-luxury-motion w-8 h-8 rounded-lg bg-[#172128] border border-[#2E3E4A] flex items-center justify-center text-[#B8C3CC] hover:text-[#C5A46D] hover:border-[#C5A46D]/60 hover:shadow-[0_6px_16px_rgba(0,0,0,0.28)]"
                        aria-label={social.label}
                      >
                        <Icon className="w-4 h-4 icon-luxury-motion group-hover/soc:scale-110" />
                      </a>
                    </RevealIcon>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Col 2: Navigation & Product Categories */}
          <div>
            <RevealHeading
              as="h5"
              delay={0.08}
              className="font-heading text-xs font-semibold text-[#FFFFFF] tracking-[0.14em] uppercase mb-4"
            >
              Website Navigation
            </RevealHeading>
            <ul className="space-y-2 text-[13px] font-normal">
              {navLinks.map((item, idx) => (
                <RevealItem as="li" key={item.to} delay={0.12 + idx * 0.04} y={8}>
                  <Link
                    to={item.to}
                    className="link-luxury-underline text-[#B8C3CC] hover:text-[#FFFFFF] transition-colors"
                  >
                    {item.label}
                  </Link>
                </RevealItem>
              ))}
            </ul>

            <RevealHeading
              as="h5"
              delay={0.28}
              className="font-heading text-[11px] font-semibold text-[#C5A46D] tracking-[0.14em] uppercase mt-5 mb-2"
            >
              Featured Categories
            </RevealHeading>
            <RevealItem delay={0.34} y={8} className="flex flex-wrap gap-x-2 gap-y-1 text-xs text-[#B8C3CC]">
              {PRODUCT_CATEGORIES.map((cat, idx) => (
                <span key={cat}>
                  <Link
                    to={`/products?category=${encodeURIComponent(cat)}`}
                    className="link-luxury-underline hover:text-[#C5A46D] transition-colors"
                  >
                    {cat}
                  </Link>
                  {idx < PRODUCT_CATEGORIES.length - 1 && <span className="ml-2 text-[#2E3E4A]">·</span>}
                </span>
              ))}
            </RevealItem>
          </div>

          {/* Col 3: Branch 1 - Gayatri Furniture */}
          <div className="space-y-3">
            <RevealHeading
              as="h5"
              delay={0.14}
              className="font-heading text-xs font-semibold text-[#FFFFFF] tracking-[0.14em] uppercase"
            >
              Gayatri Furniture
            </RevealHeading>
            <div className="space-y-2.5 text-[13px] text-[#B8C3CC] font-normal">
              <RevealItem delay={0.2} y={10}>
                <a
                  href={BRANCHES[0].mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2 hover:text-[#FFFFFF] transition-colors group leading-relaxed"
                >
                  <MapPin className="w-4 h-4 text-[#C5A46D] shrink-0 mt-0.5 icon-luxury-motion group-hover:-translate-y-0.5 group-hover:text-[#DEC498]" />
                  <span>{BRANCHES[0].address}</span>
                </a>
              </RevealItem>

              <RevealItem delay={0.26} y={8} className="flex items-center gap-2 pt-1">
                <Phone className="w-3.5 h-3.5 text-[#C5A46D] shrink-0" />
                <a
                  href={`tel:${BRANCHES[0].phoneRaw}`}
                  className="link-luxury-underline font-phone-number font-medium text-[#F5F3EF] hover:text-[#C5A46D] transition-colors"
                >
                  {BRANCHES[0].phone}
                </a>
                <span className="text-[#2E3E4A]">|</span>
                <MessageCircle className="w-3.5 h-3.5 text-[#C5A46D] shrink-0" />
                <a
                  href={BRANCHES[0].whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-luxury-underline hover:text-[#C5A46D] transition-colors"
                >
                  WhatsApp
                </a>
              </RevealItem>

              <RevealItem delay={0.32} y={8} className="pt-2">
                <a
                  href={BRANCHES[0].mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/map link-luxury-underline inline-flex items-center gap-1 text-[11px] font-medium text-[#C5A46D] hover:text-[#DEC498] transition-colors"
                >
                  <span>Open in Google Maps</span>
                  <ArrowUpRight className="w-3 h-3 icon-luxury-motion group-hover/map:translate-x-0.5 group-hover/map:-translate-y-0.5" />
                </a>
              </RevealItem>
            </div>
          </div>

          {/* Col 4: Branch 2 - Gayatri Sales */}
          <div className="space-y-3">
            <RevealHeading
              as="h5"
              delay={0.2}
              className="font-heading text-xs font-semibold text-[#FFFFFF] tracking-[0.14em] uppercase"
            >
              Gayatri Sales
            </RevealHeading>
            <div className="space-y-2.5 text-[13px] text-[#B8C3CC] font-normal">
              <RevealItem delay={0.26} y={10}>
                <a
                  href={BRANCHES[1].mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2 hover:text-[#FFFFFF] transition-colors group leading-relaxed"
                >
                  <MapPin className="w-4 h-4 text-[#C5A46D] shrink-0 mt-0.5 icon-luxury-motion group-hover:-translate-y-0.5 group-hover:text-[#DEC498]" />
                  <span>{BRANCHES[1].address}</span>
                </a>
              </RevealItem>

              <RevealItem delay={0.32} y={8} className="flex items-center gap-2 pt-1">
                <Phone className="w-3.5 h-3.5 text-[#C5A46D] shrink-0" />
                <a
                  href={`tel:${BRANCHES[1].phoneRaw}`}
                  className="link-luxury-underline font-phone-number font-medium text-[#F5F3EF] hover:text-[#C5A46D] transition-colors"
                >
                  {BRANCHES[1].phone}
                </a>
                <span className="text-[#2E3E4A]">|</span>
                <MessageCircle className="w-3.5 h-3.5 text-[#C5A46D] shrink-0" />
                <a
                  href={BRANCHES[1].whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-luxury-underline hover:text-[#C5A46D] transition-colors"
                >
                  WhatsApp
                </a>
              </RevealItem>

              <RevealItem delay={0.38} y={8} className="flex items-center gap-2 pt-1">
                <Mail className="w-3.5 h-3.5 text-[#C5A46D] shrink-0" />
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="link-luxury-underline hover:text-[#FFFFFF] transition-colors truncate"
                >
                  {COMPANY_INFO.email}
                </a>
              </RevealItem>

              <RevealItem delay={0.44} y={8} className="pt-2">
                <a
                  href={BRANCHES[1].mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/map link-luxury-underline inline-flex items-center gap-1 text-[11px] font-medium text-[#C5A46D] hover:text-[#DEC498] transition-colors"
                >
                  <span>Open in Google Maps</span>
                  <ArrowUpRight className="w-3 h-3 icon-luxury-motion group-hover/map:translate-x-0.5 group-hover/map:-translate-y-0.5" />
                </a>
              </RevealItem>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="border-t border-[#2E3E4A] py-4.5 px-4 sm:px-6 lg:px-8 bg-[#172128]">
        <RevealItem
          delay={0.12}
          y={8}
          className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#B8C3CC]"
        >
          <p className="copy-footer-29 font-normal">{COMPANY_INFO.copyright}</p>
          <div className="flex items-center gap-3 font-normal">
            <span>Vadodara, Gujarat</span>
            <span className="text-[#2E3E4A]" aria-hidden="true">·</span>
            <span>Luxury Furniture Store</span>
          </div>
        </RevealItem>
      </div>
    </footer>
  );
}
