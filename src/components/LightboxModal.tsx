import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ZoomIn, MessageCircle, ExternalLink } from 'lucide-react';
import { LUXURY_EASE } from './MotionPrimitives';

interface LightboxModalProps {
  isOpen: boolean;
  onClose: () => void;
  image: string;
  title: string;
  category?: string;
  alt?: string;
}

export default function LightboxModal({
  isOpen,
  onClose,
  image,
  title,
  category,
  alt
}: LightboxModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const whatsappMessage = encodeURIComponent(
    `Hello Gayatri Furniture! I am interested in inquiring about "${title}"${category ? ` (${category})` : ''}. Could you please share more details and pricing?`
  );
  const whatsappUrl = `https://wa.me/918320040689?text=${whatsappMessage}`;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: LUXURY_EASE }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#172128]/90 backdrop-blur-md p-4 sm:p-6"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={title}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.34, ease: LUXURY_EASE }}
            className="relative max-w-4xl w-full bg-[#202C35] rounded-2xl overflow-hidden shadow-2xl border border-[#2E3E4A] flex flex-col max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4.5 border-b border-[#2E3E4A] bg-[#172128] text-[#F5F3EF]">
              <div>
                {category && (
                  <motion.span
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.08, ease: LUXURY_EASE }}
                    className="text-[10px] uppercase tracking-[0.18em] text-[#C5A46D] font-semibold block mb-0.5"
                  >
                    {category}
                  </motion.span>
                )}
                <motion.h3
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: 0.12, ease: LUXURY_EASE }}
                  className="font-heading text-lg font-semibold text-[#FFFFFF] tracking-wide"
                >
                  {title}
                </motion.h3>
              </div>
              <button
                onClick={onClose}
                className="group/close p-2 rounded-lg text-[#B8C3CC] hover:text-[#FFFFFF] hover:bg-[#202C35] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A46D]"
                aria-label="Close modal"
              >
                <X className="w-5 h-5 icon-luxury-motion group-hover/close:rotate-90" />
              </button>
            </div>

            {/* Image Display */}
            <div className="relative flex-1 bg-[#172128] flex items-center justify-center p-4 overflow-hidden min-h-[300px]">
              <motion.img
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.42, delay: 0.1, ease: LUXURY_EASE }}
                src={image}
                alt={alt || title}
                className="max-h-[62vh] w-auto max-w-full object-contain rounded-lg select-none"
              />
            </div>

            {/* Footer actions */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.16, ease: LUXURY_EASE }}
              className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 bg-[#172128] border-t border-[#2E3E4A] text-[#F5F3EF]"
            >
              <div className="flex items-center gap-2 text-xs text-[#B8C3CC] font-normal">
                <ZoomIn className="w-4 h-4 text-[#C5A46D]" />
                <span>High-Resolution Original Showroom Photograph</span>
              </div>

              <div className="flex items-center gap-3">
                <a
                  href={image}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/btn btn-luxury-motion inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium text-[#F5F3EF] hover:text-[#FFFFFF] bg-[#202C35] hover:bg-[#2E3E4A] border border-[#2E3E4A] rounded-lg"
                >
                  <ExternalLink className="w-3.5 h-3.5 text-[#C5A46D] icon-luxury-motion group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                  <span>Full View</span>
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/btn btn-luxury-motion inline-flex items-center gap-1.5 px-4.5 py-1.5 text-xs font-semibold text-[#202C35] bg-[#C5A46D] hover:bg-[#AD8C54] hover:text-[#FFFFFF] rounded-lg shadow-xs tracking-wide"
                >
                  <MessageCircle className="w-4 h-4 icon-luxury-motion group-hover/btn:scale-110" />
                  <span>Inquire on WhatsApp</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
