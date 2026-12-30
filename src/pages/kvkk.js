import Head from 'next/head';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ShieldCheck, ChevronRight } from 'lucide-react';
import { useLanguage } from '@/utils/LanguageContext';

export default function KvkkPage() {
  const { t } = useLanguage();
  const sections = t('kvkk.sections');

  return (
    <>
      <Head>
        <title>{t('kvkk.pageTitle')}</title>
        <meta name="description" content={t('kvkk.metaDesc')} />
        <meta name="robots" content="noindex, follow" />
      </Head>

      <section className="bg-navy py-14 sm:py-20 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center gap-4"
          >
            <div className="w-16 h-16 rounded-full bg-tealAccent/20 flex items-center justify-center">
              <ShieldCheck size={32} className="text-emeraldBright" aria-hidden="true" />
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight">
              {t('kvkk.headerTitle')}
            </h1>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto">{t('kvkk.headerSubtitle')}</p>
          </motion.div>
        </div>
      </section>

      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <nav className="flex items-center gap-1 text-sm text-gray-500">
            <Link href="/" className="hover:text-tealAccent transition-colors">
              {t('kvkk.breadcrumbHome')}
            </Link>
            <ChevronRight size={14} className="text-gray-400" aria-hidden="true" />
            <span className="text-navy font-medium">{t('kvkk.breadcrumbCurrent')}</span>
          </nav>
        </div>
      </div>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="bg-lightGray rounded-2xl p-6 border border-navy/5">
            <p className="text-gray-600 leading-relaxed text-sm">{t('kvkk.introText')}</p>
          </div>

          {sections.map((section, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="border-b border-gray-100 pb-8 last:border-b-0"
            >
              <h2 className="text-xl font-bold text-navy mb-3 flex items-center gap-3">
                <span className="w-8 h-[3px] bg-tealAccent rounded-full shrink-0" />
                {section.title}
              </h2>
              <p className="text-gray-600 leading-relaxed">{section.text}</p>
            </motion.div>
          ))}

          <div className="flex flex-col sm:flex-row items-center gap-4 pt-4">
            <Link
              href="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3 bg-orangeAccent hover:bg-orangeAccent/90 text-white font-semibold rounded-xl shadow-lg transition-all"
            >
              {t('kvkk.ctaContact')}
            </Link>
            <Link
              href="/gizlilik"
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3 border-2 border-tealAccent text-tealAccent font-semibold rounded-xl hover:bg-tealAccent hover:text-white transition-all"
            >
              {t('kvkk.ctaPrivacy')}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
