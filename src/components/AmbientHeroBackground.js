import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const AMBIENT_SLIDES = [
  '/images/hero-lab.jpg',
  '/images/hero-facility.jpg',
  '/images/galvaniz-steel.jpg',
];

/**
 * Sits fixed behind the Hero / slogan section with zero fullscreen intro overlay.
 * When you have a corporate MP4 later, pass `videoSrc="/videos/dov_tanitim.mp4"`
 * to switch seamlessly to native looping video.
 */
export default function AmbientHeroBackground({ videoSrc = null }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (videoSrc) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % AMBIENT_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [videoSrc]);

  return (
    <div
      className="fixed top-0 left-0 right-0 h-[88vh] z-0 overflow-hidden bg-navyDeep pointer-events-none select-none"
      aria-hidden="true"
    >
      {videoSrc ? (
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover opacity-45"
        >
          <source src={videoSrc} type="video/mp4" />
        </video>
      ) : (
        <AnimatePresence mode="sync">
          <motion.img
            key={AMBIENT_SLIDES[index]}
            src={AMBIENT_SLIDES[index]}
            alt=""
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: 0.42, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.8, ease: 'easeInOut' }}
            className="absolute inset-0 w-full h-full object-cover animate-kenburns"
          />
        </AnimatePresence>
      )}

      {/* Deep Navy + Green Chemistry Teal atmospheric gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-navyDeep/85 via-navy/75 to-navyDeep/95" />
      <div className="absolute inset-0 bg-molecular-grid opacity-60" />

      {/* Subtle ambient teal & orange glow orbs */}
      <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-tealAccent/20 blur-3xl" />
      <div className="absolute bottom-12 -left-24 w-80 h-80 rounded-full bg-orangeAccent/10 blur-3xl" />
    </div>
  );
}
