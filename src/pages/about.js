import Head from 'next/head';
import { motion } from 'framer-motion';
import {
  Building2,
  Compass,
  ShieldCheck,
  Target,
} from 'lucide-react';
import { useLanguage } from '@/utils/LanguageContext';

export default function AboutPage() {
  const { t } = useLanguage();

  return (
    <>
      <Head>
        <title>{t('about.pageTitle')}</title>
        <meta name="description" content={t('about.metaDesc')} />
        <meta property="og:title" content={t('about.pageTitle')} />
        <meta property="og:description" content={t('about.metaDesc')} />
      </Head>

      {/* HERO HEADER (over AmbientHeroBackground) */}
      <section className="relative py-14 sm:py-20 px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-emeraldBright text-xs sm:text-sm font-semibold mb-5"
          >
            <Building2 size={15} aria-hidden="true" />
            <span>{t('about.heroBadge')}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
            className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight"
          >
            {t('about.heroTitle')}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16 }}
            className="mt-4 text-gray-200 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed"
          >
            {t('about.heroSubtitle')}
          </motion.p>
        </div>
      </section>

      {/* CORPORATE PROFILE + MISSION / VISION / QUALITY */}
      <section className="relative z-20 py-14 sm:py-20 bg-white rounded-t-3xl shadow-2xl overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center mb-14 sm:mb-20">
            {/* Image with glow orb */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-5 relative"
            >
              <div className="absolute -inset-4 bg-tealAccent/15 rounded-3xl blur-2xl pointer-events-none" />
              <div className="relative rounded-3xl overflow-hidden shadow-2xl group">
                <img
                  src="/images/hero-facility.jpg"
                  alt="DOV Endüstriyel Üretim Tesisi"
                  className="w-full h-64 sm:h-96 lg:h-[460px] object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </motion.div>

            {/* Corporate Copy */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-7 space-y-5"
            >
              <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-tealAccent">
                {t('home.aboutEyebrow')}
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-navy tracking-tight">
                {t('home.aboutTitle')}
              </h2>
              <p className="text-gray-600 leading-relaxed">{t('home.aboutP1')}</p>
              <p className="text-gray-600 leading-relaxed">{t('home.aboutP2')}</p>

              <div className="border-l-4 border-orangeAccent bg-lightGray rounded-r-2xl p-5 italic text-navy font-medium">
                {t('home.aboutQuote')}
              </div>
            </motion.div>
          </div>

          {/* 3 Directional Cards: Mission / Vision / Quality */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-lightGray rounded-2xl p-8 border border-navy/5 hover:shadow-lg transition-shadow"
            >
              <div className="w-12 h-12 rounded-xl bg-tealAccent/10 text-tealAccent flex items-center justify-center mb-5">
                <Target size={24} aria-hidden="true" />
              </div>
              <h3 className="text-xl font-bold text-navy mb-3">{t('home.missionTitle')}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{t('home.missionDesc')}</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-lightGray rounded-2xl p-8 border border-navy/5 hover:shadow-lg transition-shadow"
            >
              <div className="w-12 h-12 rounded-xl bg-orangeAccent/10 text-orangeAccent flex items-center justify-center mb-5">
                <Compass size={24} aria-hidden="true" />
              </div>
              <h3 className="text-xl font-bold text-navy mb-3">{t('home.visionTitle')}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{t('home.visionDesc')}</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-lightGray rounded-2xl p-8 border border-navy/5 hover:shadow-lg transition-shadow"
            >
              <div className="w-12 h-12 rounded-xl bg-navy/10 text-navy flex items-center justify-center mb-5">
                <ShieldCheck size={24} aria-hidden="true" />
              </div>
              <h3 className="text-xl font-bold text-navy mb-3">{t('home.qualityTitle')}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{t('home.qualityDesc')}</p>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
