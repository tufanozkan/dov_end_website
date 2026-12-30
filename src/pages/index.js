import Head from 'next/head';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  Beaker,
  CheckCircle2,
  Factory,
  Leaf,
  Microscope,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import { useLanguage } from '@/utils/LanguageContext';
import ApplicationGallery from '@/components/ApplicationGallery';

export default function HomePage() {
  const { t } = useLanguage();

  const certs = t('home.certs');
  const whyItems = t('home.whyItems');
  const pillars = t('home.pillars');
  const greenMetrics = t('home.greenMetrics');

  const whyIcons = [Sparkles, Leaf, ShieldCheck];
  const pillarIcons = [Microscope, Users, Beaker, Factory];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'DOV Endüstriyel Bakım Kimyasalları San. ve Tic. A.Ş.',
    email: 'info@dov.com.tr',
    telephone: '+90-236-233-15-53',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Güzelyurt Mah. 5781 Sk. No: 4/A-63',
      addressLocality: 'Yunusemre',
      addressRegion: 'Manisa',
      postalCode: '45030',
      addressCountry: 'TR',
    },
  };

  return (
    <>
      <Head>
        <title>{t('home.pageTitle')}</title>
        <meta name="description" content={t('home.metaDesc')} />
        <meta property="og:title" content={t('home.pageTitle')} />
        <meta property="og:description" content={t('home.metaDesc')} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </Head>

      {/* 1. HERO SECTION (transparent over AmbientHeroBackground, blending seamlessly into bg-navy) */}
      <section className="relative min-h-[calc(100svh-5rem)] sm:min-h-[calc(100svh-6rem)] flex flex-col justify-between text-center">
        <div className="flex-1 flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 pb-10 sm:pb-12">
          <div className="max-w-5xl mx-auto w-full">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-emeraldBright text-xs sm:text-sm font-semibold tracking-wide mb-6"
            >
              <Leaf size={15} aria-hidden="true" />
              <span>{t('home.heroBadge')}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1 }}
              className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.12]"
            >
              {t('home.heroTitlePrefix')}{' '}
              <span className="block mt-2 bg-gradient-to-r from-emeraldBright via-[#4fd1b5] to-orangeAccent bg-clip-text text-transparent">
                {t('home.heroTitleHighlight')}
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.22 }}
              className="mt-5 sm:mt-6 text-base sm:text-lg md:text-xl text-gray-200 max-w-3xl mx-auto leading-relaxed"
            >
              {t('home.heroSubtitle')}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.34 }}
              className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4"
            >
              <Link
                href="/products"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-orangeAccent hover:bg-orangeAccent/90 text-white font-bold text-sm sm:text-base shadow-xl hover:shadow-orangeAccent/30 transition-all duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orangeAccent"
              >
                <span>{t('home.heroCtaProducts')}</span>
                <ArrowRight size={18} aria-hidden="true" />
              </Link>

              <Link
                href="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/25 text-white font-semibold text-sm sm:text-base transition-all duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emeraldBright"
              >
                <span>{t('home.heroCtaQuote')}</span>
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Bouncing Scroll Indicator — seamlessly merges into bg-navy below */}
        <div className="w-full pt-8 pb-6 bg-gradient-to-b from-transparent via-navy/85 to-navy flex justify-center">
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="flex flex-col items-center gap-2 text-white/70 text-xs tracking-widest uppercase"
          >
            <span>{t('home.scrollHint')}</span>
            <div className="w-[2px] h-8 bg-gradient-to-b from-emeraldBright to-transparent rounded-full" />
          </motion.div>
        </div>
      </section>

      {/* 2. CERTIFICATE & STANDARD TRUST BADGE STRIP */}
      <section className="relative z-20 bg-navy py-10 border-t border-white/10 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-xs font-bold uppercase tracking-[0.2em] text-emeraldBright mb-6">
            {t('home.certTitle')}
          </p>
          <div className="flex flex-wrap justify-center gap-3 lg:grid lg:grid-cols-7">
            {certs.map((cert, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="group w-[calc(50%-0.375rem)] sm:w-[calc(33.333%-0.5rem)] lg:w-auto flex flex-col items-center justify-center text-center px-3 py-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-emeraldBright/50 transition-all duration-300"
              >
                <Award
                  size={20}
                  className="text-emeraldBright group-hover:text-orangeAccent transition-colors mb-1.5"
                  aria-hidden="true"
                />
                <span className="text-white font-extrabold text-xs tracking-wide">{cert.code}</span>
                <span className="text-[11px] text-gray-400 mt-0.5">{cert.desc}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. WHY DOV INDUSTRIAL? */}
      <section className="relative z-20 py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl font-extrabold text-navy tracking-tight"
            >
              {t('home.whyTitle')}
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="mt-3 text-gray-600 leading-relaxed"
            >
              {t('home.whySubtitle')}
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {whyItems.map((item, idx) => {
              const Icon = whyIcons[idx % whyIcons.length];
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="group bg-lightGray hover:bg-white rounded-3xl p-8 border border-navy/5 hover:border-tealAccent/30 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="w-14 h-14 rounded-2xl bg-tealAccent/10 group-hover:bg-tealAccent text-tealAccent group-hover:text-white flex items-center justify-center transition-colors duration-300 mb-6">
                    <Icon size={26} aria-hidden="true" />
                  </div>
                  <h3 className="text-xl font-bold text-navy mb-3">{item.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. 4 TRUST PILLARS */}
      <section className="relative z-20 py-20 bg-lightGray border-y border-navy/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-orangeAccent mb-2">
              {t('home.pillarsEyebrow')}
            </span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl font-extrabold text-navy tracking-tight"
            >
              {t('home.pillarsTitle')}
            </motion.h2>
            <p className="mt-3 text-gray-600">{t('home.pillarsSubtitle')}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {pillars.map((pillar, idx) => {
              const Icon = pillarIcons[idx % pillarIcons.length];
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: idx * 0.09 }}
                  className="group bg-white rounded-2xl p-7 border border-navy/10 hover:border-orangeAccent/40 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
                >
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-xl bg-navy text-emeraldBright group-hover:bg-orangeAccent group-hover:text-white flex items-center justify-center transition-colors duration-300">
                      <Icon size={22} aria-hidden="true" />
                    </div>
                    <span className="text-2xl font-black text-navy/10 group-hover:text-orangeAccent/20 transition-colors">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-navy mb-2.5 leading-snug">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed flex-grow">{pillar.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. YEŞİL KİMYA 2026 STORY SECTION */}
      <section className="relative z-20 py-24 bg-navy text-white overflow-hidden">
        <div className="absolute inset-0 bg-molecular-grid opacity-45 pointer-events-none" />
        <div className="absolute -top-32 right-0 w-[28rem] h-[28rem] rounded-full bg-tealAccent/20 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-32 -left-24 w-96 h-96 rounded-full bg-orangeAccent/10 blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-7 space-y-6"
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-tealAccent/20 border border-emeraldBright/40 text-emeraldBright text-xs sm:text-sm font-bold tracking-wide">
                <Leaf size={16} aria-hidden="true" />
                <span>{t('home.greenBadge')}</span>
              </div>

              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-tight">
                {t('home.greenTitle')}
              </h2>

              <p className="text-lg text-emeraldBright/95 font-medium leading-relaxed">
                {t('home.greenLead')}
              </p>

              <p className="text-gray-300 leading-relaxed">{t('home.greenText')}</p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                {greenMetrics.map((m, i) => (
                  <div
                    key={i}
                    className="rounded-2xl bg-white/5 border border-white/10 p-4 text-center hover:border-emeraldBright/50 transition-colors"
                  >
                    <div className="text-2xl sm:text-3xl font-extrabold text-emeraldBright">
                      {m.value}
                    </div>
                    <div className="text-[11px] sm:text-xs text-gray-300 mt-1 leading-tight">
                      {m.label}
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-3">
                <Link
                  href="/products?category=galvaniz"
                  className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-tealAccent hover:bg-emeraldBright text-white font-bold text-sm sm:text-base shadow-xl shadow-tealAccent/25 transition-all duration-300 hover:-translate-y-0.5"
                >
                  <span>{t('home.greenCta')}</span>
                  <ArrowRight size={18} aria-hidden="true" />
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-5"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-white/15 group">
                <img
                  src="/images/galvaniz-steel.jpg"
                  alt="Yeşil Kimya 2026 Galvaniz Çözümleri"
                  className="w-full h-64 sm:h-96 lg:h-[420px] object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navyDeep/85 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between gap-3 glass-dark rounded-2xl p-4">
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-emeraldBright">
                      {t('home.greenBadge')}
                    </div>
                    <div className="text-sm font-semibold text-white">
                      RoHS • REACH • WEEE • ELV • Cr(VI)-Free
                    </div>
                  </div>
                  <CheckCircle2 size={26} className="text-emeraldBright shrink-0" aria-hidden="true" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 6. INFINITE MARQUEE APPLICATION GALLERY + LIGHTBOX */}
      <ApplicationGallery />
    </>
  );
}
