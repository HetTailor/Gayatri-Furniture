import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, Mail, MapPin, Menu, X, MessageCircle, Clock, ChevronRight } from 'lucide-react';
import { COMPANY_INFO, BRANCHES } from '../data/furnitureData';
import { LUXURY_EASE } from './MotionPrimitives';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on page change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Our Products', path: '/products' },
    { name: 'Our Works', path: '/works' },
    { name: 'Our Branches', path: '/branches' },
    { name: 'Contact Us', path: '/contact' }
  ];

  return (
    <header
      className={`sticky top-0 z-40 w-full bg-[#FFFFFF]/98 backdrop-blur-md border-b border-[#202C35]/10 transition-shadow duration-300 ${
        isScrolled
          ? 'shadow-[0_6px_24px_rgba(32,44,53,0.1)]'
          : 'shadow-[0_2px_14px_rgba(32,44,53,0.06)]'
      }`}
    >
      {/* Top Announcement & Quick Contact Bar - Deep Navy Blue */}
      <div className="bg-[#202C35] text-[#F5F3EF] text-xs py-2 px-4 border-b border-[#2E3E4A]">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-y-1.5">
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: LUXURY_EASE }}
            className="flex items-center gap-3 flex-wrap"
          >
            <span className="flex items-center gap-1.5 text-[#C5A46D] font-medium tracking-wide">
              <Clock className="w-3.5 h-3.5" />
              <span>Since 1993 – Vadodara, Gujarat</span>
            </span>
            <span className="hidden md:inline-block text-[#B8C3CC]/40" aria-hidden="true">|</span>
            <span className="hidden md:inline-block text-[#F5F3EF]/90 font-normal">
              Dealer for Kurl-On Mattress & Bulk Office Furniture
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: LUXURY_EASE }}
            className="flex items-center gap-3.5 flex-wrap text-[#F5F3EF]/90"
          >
            <a
              href={`tel:${BRANCHES[0].phoneRaw}`}
              className="group/top link-luxury-underline flex items-center gap-1.5 hover:text-[#C5A46D] transition-colors"
              title="Call Gayatri Furniture"
            >
              <Phone className="w-3 h-3 text-[#C5A46D] icon-luxury-motion group-hover/top:scale-110" />
              <span className="font-phone-number font-medium">{BRANCHES[0].phone}</span>
            </a>
            <span className="text-[#B8C3CC]/35" aria-hidden="true">|</span>
            <a
              href={`tel:${BRANCHES[1].phoneRaw}`}
              className="group/top link-luxury-underline flex items-center gap-1.5 hover:text-[#C5A46D] transition-colors"
              title="Call Gayatri Sales"
            >
              <Phone className="w-3 h-3 text-[#C5A46D] icon-luxury-motion group-hover/top:scale-110" />
              <span className="font-phone-number font-medium">{BRANCHES[1].phone}</span>
            </a>
            <span className="hidden sm:inline-block text-[#B8C3CC]/35" aria-hidden="true">|</span>
            <a
              href={`mailto:${COMPANY_INFO.email}`}
              className="group/top link-luxury-underline hidden sm:flex items-center gap-1.5 hover:text-[#C5A46D] transition-colors"
              title="Email Gayatri Furniture"
            >
              <Mail className="w-3 h-3 text-[#C5A46D] icon-luxury-motion group-hover/top:scale-110" />
              <span className="tracking-tight">{COMPANY_INFO.email}</span>
            </a>
          </motion.div>
        </div>
      </div>

      {/* Main Navigation Bar - Strictly Single Horizontal Line */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4">
          {/* Brand Logo */}
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.05, ease: LUXURY_EASE }}
          >
            <Link to="/" className="shrink-0 flex flex-col group py-1">
              <span className="font-heading text-xl sm:text-2xl font-bold tracking-tight text-[#202C35] group-hover:text-[#AD8C54] transition-colors whitespace-nowrap">
                GAYATRI FURNITURE
              </span>
              <span className="text-[10px] sm:text-[11px] text-[#5C656C] tracking-[0.14em] font-medium uppercase mt-0.5 whitespace-nowrap">
                & Gayatri Sales · Since 1993
              </span>
            </Link>
          </motion.div>

          {/* Desktop Nav Links - Single Line Guarantee with No Text Wrap */}
          <nav
            className="hidden lg:flex items-center justify-center flex-nowrap gap-1 xl:gap-2 shrink-0"
            aria-label="Main Navigation"
          >
            {navItems.map((item, idx) => (
              <motion.div
                key={item.path}
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.42, delay: 0.08 + idx * 0.04, ease: LUXURY_EASE }}
              >
                <NavLink
                  to={item.path}
                  end={item.path === '/'}
                  className={({ isActive }) =>
                    `group/nav whitespace-nowrap px-2.5 xl:px-3 py-1.5 text-[13.5px] xl:text-[14px] font-medium tracking-[-0.005em] transition-colors relative flex items-center shrink-0 ${
                      isActive
                        ? 'text-[#202C35] font-semibold'
                        : 'text-[#252525]/80 hover:text-[#202C35] hover:bg-[#F5F3EF] rounded-md'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span className="whitespace-nowrap select-none">{item.name}</span>
                      {isActive ? (
                        <motion.span
                          layoutId="nav-active-underline"
                          transition={{ duration: 0.35, ease: LUXURY_EASE }}
                          className="absolute bottom-0 left-2.5 right-2.5 xl:left-3 xl:right-3 h-[2px] bg-[#C5A46D] rounded-full"
                        />
                      ) : (
                        <span className="absolute bottom-0 left-2.5 right-2.5 xl:left-3 xl:right-3 h-[1.5px] bg-[#C5A46D]/75 rounded-full scale-x-0 origin-left transition-transform duration-300 ease-out group-hover/nav:scale-x-100" />
                      )}
                    </>
                  )}
                </NavLink>
              </motion.div>
            ))}
          </nav>

          {/* Quick Actions (Desktop) */}
          <motion.div
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.16, ease: LUXURY_EASE }}
            className="hidden sm:flex items-center gap-2 xl:gap-3 shrink-0"
          >
            <a
              href="https://wa.me/918320040689"
              target="_blank"
              rel="noopener noreferrer"
              className="group/btn btn-luxury-motion hidden xl:inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold tracking-[0.02em] text-[#202C35] bg-[#F5F3EF] hover:bg-[#ECE8E0] border border-[#C5A46D]/45 hover:border-[#C5A46D] rounded-lg whitespace-nowrap"
            >
              <MessageCircle className="w-3.5 h-3.5 text-[#C5A46D] icon-luxury-motion group-hover/btn:scale-110" />
              <span>WhatsApp</span>
            </a>

            <Link
              to="/contact"
              className="group/btn btn-luxury-motion inline-flex items-center gap-1 px-3.5 xl:px-4 py-2 text-xs font-semibold tracking-[0.04em] text-[#FFFFFF] bg-[#202C35] hover:bg-[#C5A46D] hover:text-[#202C35] border border-[#202C35] hover:border-[#C5A46D] rounded-lg shadow-xs hover:shadow-[0_8px_20px_rgba(32,44,53,0.16)] whitespace-nowrap"
            >
              <span>Consult Now</span>
              <ChevronRight className="w-3.5 h-3.5 icon-luxury-motion group-hover/btn:translate-x-0.5" />
            </Link>
          </motion.div>

          {/* Mobile Hamburger Button - Triggered on screens < lg */}
          <div className="flex items-center lg:hidden shrink-0">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              type="button"
              className="p-2 rounded-lg text-[#202C35] hover:bg-[#F5F3EF] transition-colors focus:outline-none focus:ring-2 focus:ring-[#C5A46D]"
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: LUXURY_EASE }}
            className="lg:hidden bg-[#FFFFFF] border-b border-[#202C35]/15 px-4 pt-2 pb-6 space-y-2 shadow-lg"
          >
            <nav className="flex flex-col space-y-1">
              {navItems.map((item, idx) => (
                <motion.div
                  key={item.path}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.25, delay: idx * 0.04, ease: LUXURY_EASE }}
                >
                  <NavLink
                    to={item.path}
                    end={item.path === '/'}
                    className={({ isActive }) =>
                      `group/mob px-4 py-3 text-sm font-semibold tracking-wide rounded-lg flex items-center justify-between transition-colors whitespace-nowrap ${
                        isActive
                          ? 'bg-[#F5F3EF] text-[#202C35] border-l-4 border-[#C5A46D]'
                          : 'text-[#252525]/80 hover:bg-[#F5F3EF] hover:text-[#202C35]'
                      }`
                    }
                  >
                    <span>{item.name}</span>
                    <ChevronRight className="w-4 h-4 text-[#5C656C] icon-luxury-motion group-hover/mob:translate-x-1 group-hover/mob:text-[#C5A46D]" />
                  </NavLink>
                </motion.div>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, delay: 0.22, ease: LUXURY_EASE }}
              className="pt-4 border-t border-[#202C35]/10 flex flex-col gap-2"
            >
              <a
                href="https://wa.me/918320040689"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-luxury-motion flex items-center justify-center gap-2 w-full py-2.5 px-4 text-xs font-semibold text-[#202C35] bg-[#F5F3EF] hover:bg-[#ECE8E0] border border-[#C5A46D]/45 rounded-lg whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 text-[#C5A46D]" />
                <span>Chat on WhatsApp (+91 83200 40689)</span>
              </a>

              <div className="text-xs text-[#5C656C] pt-2 px-1 space-y-1.5 font-sans-body">
                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#C5A46D] shrink-0" />
                  <span className="text-[#252525]/80">Kothi Char Rasta & Harni Warasiya Ring Rd, Vadodara</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-[#C5A46D] shrink-0" />
                  <span className="text-[#252525]/80">{COMPANY_INFO.email}</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
