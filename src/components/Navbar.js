import Link from 'next/link';
import { useRouter } from 'next/router';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Globe } from 'lucide-react';
import { useLanguage } from '@/utils/LanguageContext';

export default function Navbar() {
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  const navItems = [
    { href: '/', label: t('nav.home') },
    { href: '/about', label: t('nav.about') },
    { href: '/products', label: t('nav.products') },
    { href: '/contact', label: t('nav.contact') },
  ];

  const toggleLanguage = () => {
    setLanguage(language === 'tr' ? 'en' : 'tr');
  };

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 right-0 z-50 bg-white/85 backdrop-blur-lg border-b border-navy/10 shadow-sm"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 sm:h-24">
          {/* Corporate Logo */}
          <Link
            href="/"
            className="flex items-center gap-3 shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orangeAccent rounded-lg py-1"
            onClick={() => setMobileMenuOpen(false)}
          >
            <img
              src="/logos/dov-logo.png"
              alt="DOV Endüstriyel Bakım Kimyasalları San. ve Tic. A.Ş."
              className="h-14 sm:h-[76px] w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03]"
            />
          </Link>

          {/* Desktop Navigation — 4 Core Tabs */}
          <nav className="hidden md:flex items-center gap-8" aria-label="Primary Navigation">
            {navItems.map((item) => {
              const isActive = router.pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative py-2 text-sm font-semibold tracking-wide transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orangeAccent rounded-sm ${
                    isActive ? 'text-navy' : 'text-navy/70 hover:text-tealAccent'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.div
                      layoutId="navbar-indicator"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                      className="absolute bottom-0 left-0 right-0 h-[3px] bg-orangeAccent rounded-full"
                    />
                  )}
                </Link>
              );
            })}

            {/* Language Switcher */}
            <button
              type="button"
              onClick={toggleLanguage}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold border border-navy/15 text-navy hover:border-tealAccent hover:text-tealAccent hover:bg-tealAccent/5 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orangeAccent"
              aria-label="Dil Değiştir / Switch Language"
            >
              <Globe size={15} className="text-tealAccent" aria-hidden="true" />
              <span>{t('nav.langSwitch')}</span>
            </button>
          </nav>

          {/* Mobile Controls */}
          <div className="flex md:hidden items-center gap-2">
            <button
              type="button"
              onClick={toggleLanguage}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full text-xs font-bold border border-navy/15 text-navy hover:border-tealAccent cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orangeAccent"
              aria-label="Dil Değiştir / Switch Language"
            >
              <Globe size={14} className="text-tealAccent" aria-hidden="true" />
              <span>{t('nav.langSwitch')}</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="p-2 rounded-lg text-navy hover:bg-lightGray transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orangeAccent"
              aria-label={mobileMenuOpen ? t('nav.menuClose') : t('nav.menuOpen')}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden overflow-y-auto max-h-[calc(100vh-5rem)] bg-white border-t border-navy/10 shadow-lg"
          >
            <div className="px-4 py-4 space-y-2">
              {navItems.map((item) => {
                const isActive = router.pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`block px-4 py-3 rounded-xl text-sm font-semibold transition-colors ${
                      isActive
                        ? 'bg-navy text-white'
                        : 'text-navy/80 hover:bg-lightGray hover:text-tealAccent'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
