import '@/styles/globals.css';
import { AnimatePresence, motion } from 'framer-motion';
import { LanguageProvider } from '@/utils/LanguageContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import AmbientHeroBackground from '@/components/AmbientHeroBackground';

export default function App({ Component, pageProps, router }) {
  const showAmbientHeroBg =
    router.pathname === '/' ||
    router.pathname === '/about' ||
    router.pathname === '/products';

  return (
    <LanguageProvider>
      <div className="min-h-screen flex flex-col relative overflow-x-clip">
        {showAmbientHeroBg && <AmbientHeroBackground />}

        <Navbar />

        <AnimatePresence mode="wait" initial={false}>
          <motion.main
            key={router.asPath.split('?')[0]}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="flex-grow pt-20 sm:pt-24 relative z-10"
          >
            <Component {...pageProps} />
          </motion.main>
        </AnimatePresence>

        <Footer />
      </div>
    </LanguageProvider>
  );
}
