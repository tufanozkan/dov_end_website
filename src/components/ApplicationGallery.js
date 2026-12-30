import { useState, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ZoomIn, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { useLanguage } from '@/utils/LanguageContext';

export default function ApplicationGallery() {
  const { t } = useLanguage();
  const items = t('home.galleryItems');
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const closeLightbox = useCallback(() => setSelectedIndex(null), []);
  const showPrev = useCallback(() => {
    setSelectedIndex((prev) => (prev === null ? null : (prev - 1 + items.length) % items.length));
  }, [items.length]);
  const showNext = useCallback(() => {
    setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % items.length));
  }, [items.length]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedIndex, closeLightbox, showPrev, showNext]);

  const renderTrack = (trackPrefix) => (
    <div
      className="flex shrink-0 items-center gap-6 animate-marquee group-hover:[animation-play-state:paused]"
      style={{ '--marquee-gap': '1.5rem' }}
    >
      {items.map((item, idx) => (
        <button
          key={`${trackPrefix}-${idx}`}
          type="button"
          onClick={() => setSelectedIndex(idx)}
          className="group/card relative w-64 sm:w-80 md:w-96 h-48 sm:h-56 md:h-60 rounded-2xl overflow-hidden bg-navy shadow-md hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 shrink-0 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orangeAccent"
        >
          <img
            src={item.src}
            alt={item.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover/card:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navyDeep/90 via-navy/25 to-transparent opacity-85 group-hover/card:opacity-95 transition-opacity" />

          {/* Hover Zoom Badge */}
          <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/15 backdrop-blur-md border border-white/25 flex items-center justify-center text-white opacity-0 group-hover/card:opacity-100 scale-90 group-hover/card:scale-100 transition-all duration-300">
            <ZoomIn size={18} aria-hidden="true" />
          </div>

          <div className="absolute bottom-4 left-4 right-4">
            <span className="inline-block text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-tealAccent/90 text-white mb-2">
              {item.tag}
            </span>
            <p className="text-white font-semibold text-base leading-snug">{item.title}</p>
          </div>
        </button>
      ))}
    </div>
  );

  return (
    <section className="py-20 bg-white relative z-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-extrabold text-navy tracking-tight"
        >
          {t('home.galleryTitle')}
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="mt-3 text-gray-600 max-w-2xl mx-auto"
        >
          {t('home.gallerySubtitle')}
        </motion.p>
      </div>

      {/* Seamless Dual-Track Marquee with Edge Fades */}
      <div className="relative group flex gap-6 overflow-hidden py-4">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-8 sm:w-20 md:w-28 bg-gradient-to-r from-white to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-8 sm:w-20 md:w-28 bg-gradient-to-l from-white to-transparent z-10" />
        {renderTrack('a')}
        {renderTrack('b')}
      </div>

      {/* Lightbox Modal rendered in Portal above Navbar & Footer */}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {selectedIndex !== null && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={closeLightbox}
                className="fixed inset-0 z-[100] bg-navyDeep/95 backdrop-blur-md flex flex-col items-center justify-center p-4 sm:p-8"
                role="dialog"
                aria-modal="true"
                aria-label={items[selectedIndex].title}
              >
                <button
                  type="button"
                  onClick={closeLightbox}
                  className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20 p-2.5 sm:p-3 rounded-full bg-white/15 hover:bg-white/25 text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orangeAccent"
                  aria-label={t('home.galleryClose')}
                >
                  <X size={24} />
                </button>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    showPrev();
                  }}
                  className="hidden sm:flex absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-white/15 hover:bg-white/25 text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orangeAccent"
                  aria-label={t('home.galleryPrev')}
                >
                  <ChevronLeft size={28} />
                </button>

                <motion.div
                  key={selectedIndex}
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.25 }}
                  onClick={(e) => e.stopPropagation()}
                  className="w-full max-w-4xl sm:px-14 flex flex-col items-center"
                >
                  <img
                    src={items[selectedIndex].src}
                    alt={items[selectedIndex].title}
                    className="max-h-[62vh] sm:max-h-[74vh] max-w-full w-auto rounded-2xl shadow-2xl border border-white/15 object-contain"
                  />
                  <div className="mt-4 text-center px-2">
                    <span className="inline-block text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-tealAccent text-white mb-2">
                      {items[selectedIndex].tag}
                    </span>
                    <p className="text-white text-base sm:text-lg font-bold">
                      {items[selectedIndex].title}
                    </p>
                    <p className="text-gray-400 text-xs mt-1">
                      {selectedIndex + 1} / {items.length}
                    </p>
                  </div>

                  {/* Mobile Prev / Next controls */}
                  <div className="flex sm:hidden items-center justify-center gap-4 mt-4">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        showPrev();
                      }}
                      className="p-3 rounded-full bg-white/15 active:bg-white/25 text-white transition-colors cursor-pointer"
                      aria-label={t('home.galleryPrev')}
                    >
                      <ChevronLeft size={24} />
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        showNext();
                      }}
                      className="p-3 rounded-full bg-white/15 active:bg-white/25 text-white transition-colors cursor-pointer"
                      aria-label={t('home.galleryNext')}
                    >
                      <ChevronRight size={24} />
                    </button>
                  </div>
                </motion.div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    showNext();
                  }}
                  className="hidden sm:flex absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-white/15 hover:bg-white/25 text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orangeAccent"
                  aria-label={t('home.galleryNext')}
                >
                  <ChevronRight size={28} />
                </button>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
}
