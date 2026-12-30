import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { Fragment, useState, useEffect, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  Wrench,
  FlaskConical,
  Car,
  Leaf,
  Waves,
  Droplets,
  Search,
  X,
  FileText,
  HelpCircle,
  ChevronDown,
  ChevronUp,
  Star,
  ArrowRight,
} from 'lucide-react';
import { useLanguage } from '@/utils/LanguageContext';
import { PRODUCT_CATEGORIES, TOTAL_PRODUCT_COUNT } from '@/data/productsData';

const ICON_MAP = {
  Sparkles,
  Wrench,
  FlaskConical,
  Car,
  Leaf,
  Waves,
  Droplets,
};

export default function ProductsPage() {
  const router = useRouter();
  const { language, t } = useLanguage();
  const [activeCategoryId, setActiveCategoryId] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const categoryButtonRefs = useRef({});

  const scrollCategoryIntoViewIfNeeded = (id, force = false) => {
    requestAnimationFrame(() => {
      const el = categoryButtonRefs.current[id];
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const topOffset = window.innerWidth >= 640 ? 112 : 96;
      const needsScroll =
        force || rect.top < topOffset - 12 || rect.top > window.innerHeight * 0.52;
      if (needsScroll) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  };

  useEffect(() => {
    if (!router.isReady) return;
    const catParam = router.query.category;
    if (typeof catParam === 'string') {
      const exists = PRODUCT_CATEGORIES.some((c) => c.id === catParam);
      if (exists) {
        setActiveCategoryId(catParam);
        setSearchQuery('');
        setTimeout(() => scrollCategoryIntoViewIfNeeded(catParam, true), 150);
      }
    }
  }, [router.isReady, router.query.category]);

  const handleSelectCategory = (id) => {
    setSearchQuery('');
    if (activeCategoryId === id) {
      setActiveCategoryId(null);
      return;
    }
    setActiveCategoryId(id);
    setTimeout(() => scrollCategoryIntoViewIfNeeded(id), 80);
  };

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLocaleLowerCase(language === 'en' ? 'en-US' : 'tr-TR');
    if (!q) return [];
    const matches = [];
    for (const cat of PRODUCT_CATEGORIES) {
      const catCopy = cat[language] || cat.tr;
      for (const prod of cat.products) {
        const prodCopy = prod[language] || prod.tr;
        const prodTags = language === 'en' && prod.tagsEn ? prod.tagsEn : prod.tags || [];
        const haystack = [
          prod.code,
          prodCopy.name,
          prodCopy.desc,
          catCopy.title,
          ...prodTags,
        ]
          .join(' ')
          .toLocaleLowerCase(language === 'en' ? 'en-US' : 'tr-TR');
        if (haystack.includes(q)) {
          matches.push({ product: prod, category: cat });
        }
      }
    }
    return matches;
  }, [searchQuery, language]);

  const buildContactHref = (type, productCode, categoryTitle) => ({
    pathname: '/contact',
    query: {
      type,
      product: productCode,
      category: categoryTitle,
    },
  });

  const renderProductCard = (product, category, idx) => {
    const pCopy = product[language] || product.tr;
    const cCopy = category[language] || category.tr;
    const productTags = language === 'en' && product.tagsEn ? product.tagsEn : product.tags || [];

    return (
      <motion.div
        key={`${category.id}-${product.code}`}
        layout
        initial={{ opacity: 0, y: 18, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -12, scale: 0.97 }}
        transition={{ duration: 0.32, delay: Math.min(idx * 0.03, 0.35) }}
        className="group bg-white rounded-2xl p-6 border border-navy/10 hover:border-tealAccent/50 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
      >
        <div>
          <div className="flex items-center justify-between gap-2 mb-3">
            <span className="inline-block font-extrabold text-xs sm:text-sm tracking-wide px-3 py-1 rounded-lg bg-navy text-white group-hover:bg-tealAccent transition-colors">
              {product.code}
            </span>
            {product.featured && (
              <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-orangeAccent/10 text-orangeAccent">
                <Star size={11} className="fill-orangeAccent" aria-hidden="true" />
                {t('products.featuredBadge')}
              </span>
            )}
          </div>

          <h3 className="text-base sm:text-lg font-bold text-navy leading-snug mb-2">
            {pCopy.name}
          </h3>

          <p className="text-sm text-gray-600 leading-relaxed mb-4">{pCopy.desc}</p>

          {productTags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mb-5">
              {productTags.map((tag, i) => (
                <span
                  key={i}
                  className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${
                    tag.includes('Yeşil') || tag.includes('Green') || tag.includes('Cr(VI)')
                      ? 'bg-tealAccent/15 text-tealAccent border border-tealAccent/25'
                      : 'bg-lightGray text-navy/75'
                  }`}
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="pt-4 border-t border-gray-100 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <Link
            href={buildContactHref('quote', product.code, cCopy.shortTitle)}
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-orangeAccent hover:bg-orangeAccent/90 text-white text-xs font-bold shadow-sm hover:shadow-md transition-all duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orangeAccent"
          >
            <FileText size={14} aria-hidden="true" />
            <span>{t('products.btnQuote')}</span>
          </Link>

          <Link
            href={buildContactHref('question', product.code, cCopy.shortTitle)}
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl border border-tealAccent/40 text-tealAccent hover:bg-tealAccent hover:text-white text-xs font-bold transition-all duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tealAccent"
          >
            <HelpCircle size={14} aria-hidden="true" />
            <span>{t('products.btnQuestion')}</span>
          </Link>
        </div>
      </motion.div>
    );
  };

  return (
    <>
      <Head>
        <title>{t('products.pageTitle')}</title>
        <meta name="description" content={t('products.metaDesc')} />
        <meta property="og:title" content={t('products.pageTitle')} />
        <meta property="og:description" content={t('products.metaDesc')} />
      </Head>

      {/* HERO HEADER */}
      <section className="relative py-14 sm:py-20 px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-emeraldBright text-xs sm:text-sm font-semibold mb-5"
          >
            <FlaskConical size={15} aria-hidden="true" />
            <span>
              {t('products.heroBadge')} ({TOTAL_PRODUCT_COUNT}+)
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
            className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight"
          >
            {t('products.heroTitle')}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16 }}
            className="mt-4 text-gray-200 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed"
          >
            {t('products.heroSubtitle')}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.24 }}
            className="mt-8 max-w-2xl mx-auto relative"
          >
            <Search
              size={20}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t('products.searchPlaceholder')}
              className="w-full pl-12 pr-12 py-4 rounded-2xl bg-white/95 text-navy placeholder-gray-400 shadow-2xl border border-white/40 focus:outline-none focus:ring-2 focus:ring-orangeAccent text-sm sm:text-base"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1.5 rounded-full text-gray-500 hover:bg-gray-100 hover:text-navy cursor-pointer"
                aria-label={t('products.searchClear')}
              >
                <X size={18} />
              </button>
            )}
          </motion.div>
        </div>
      </section>

      {/* INTERACTIVE CATALOG */}
      <section className="relative z-20 bg-lightGray rounded-t-3xl shadow-2xl py-12 sm:py-14 min-h-[60vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatePresence mode="wait">
            {searchQuery.trim() ? (
              <motion.div
                key="search-results"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.28 }}
              >
                <div className="flex flex-wrap items-center justify-between gap-3 mb-6 bg-white rounded-2xl p-5 border border-navy/10 shadow-sm">
                  <div>
                    <h2 className="text-xl font-extrabold text-navy">
                      {t('products.searchResultsLabel')}: “{searchQuery}”
                    </h2>
                    <p className="text-sm text-gray-500">
                      {searchResults.length} {t('products.productsCountSuffix')}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-lightGray hover:bg-navy hover:text-white text-xs font-bold text-navy transition-colors cursor-pointer"
                  >
                    <X size={14} />
                    <span>{t('products.searchClear')}</span>
                  </button>
                </div>

                {searchResults.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {searchResults.map(({ product, category }, idx) =>
                      renderProductCard(product, category, idx)
                    )}
                  </div>
                ) : (
                  <div className="bg-white rounded-3xl p-10 sm:p-12 text-center border border-navy/10 shadow-sm">
                    <p className="text-gray-600 max-w-lg mx-auto mb-6">{t('products.noResults')}</p>
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-orangeAccent hover:bg-orangeAccent/90 text-white text-sm font-bold transition-colors"
                    >
                      <span>{t('products.customFormulaCta')}</span>
                      <ArrowRight size={16} />
                    </Link>
                  </div>
                )}
              </motion.div>
            ) : (
              <motion.div
                key="category-grid"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-navy/60 mb-4 text-center sm:text-left">
                  {t('products.selectGroupHint')}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  {PRODUCT_CATEGORIES.map((cat) => {
                    const Icon = ICON_MAP[cat.icon] || FlaskConical;
                    const copy = cat[language] || cat.tr;
                    const isSelected = activeCategoryId === cat.id;

                    return (
                      <Fragment key={cat.id}>
                        <motion.button
                          ref={(el) => {
                            categoryButtonRefs.current[cat.id] = el;
                          }}
                          type="button"
                          aria-expanded={isSelected}
                          whileHover={{ y: -3 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => handleSelectCategory(cat.id)}
                          className={`scroll-mt-24 sm:scroll-mt-28 relative text-left rounded-2xl p-5 border transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orangeAccent ${
                            isSelected
                              ? 'bg-navy text-white border-navy shadow-xl ring-2 ring-orangeAccent/70'
                              : 'bg-white text-navy border-navy/10 hover:border-tealAccent/50 shadow-sm hover:shadow-md'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2 mb-3">
                            <div
                              className={`w-11 h-11 rounded-xl flex items-center justify-center transition-colors ${
                                isSelected
                                  ? 'bg-tealAccent text-white'
                                  : cat.greenChemistry
                                    ? 'bg-tealAccent/15 text-tealAccent'
                                    : 'bg-lightGray text-navy'
                              }`}
                            >
                              <Icon size={21} aria-hidden="true" />
                            </div>

                            <span
                              className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                                cat.greenChemistry
                                  ? isSelected
                                    ? 'bg-emeraldBright text-navyDeep'
                                    : 'bg-tealAccent/15 text-tealAccent border border-tealAccent/30'
                                  : isSelected
                                    ? 'bg-white/15 text-white'
                                    : 'bg-lightGray text-navy/70'
                              }`}
                            >
                              {copy.badge}
                            </span>
                          </div>

                          <h2
                            className={`font-bold text-sm sm:text-base leading-snug mb-1.5 ${
                              isSelected ? 'text-white' : 'text-navy'
                            }`}
                          >
                            {copy.title}
                          </h2>

                          <div
                            className={`mt-3 flex items-center justify-between text-xs font-semibold ${
                              isSelected ? 'text-emeraldBright' : 'text-tealAccent'
                            }`}
                          >
                            <span>
                              {isSelected ? t('products.hideGroup') : t('products.showGroup')}
                            </span>
                            {isSelected ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                          </div>
                        </motion.button>

                        {isSelected && (
                          <motion.div
                            key={`panel-${cat.id}`}
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                            className="col-span-full bg-white/70 rounded-3xl p-4 sm:p-6 lg:p-7 border border-tealAccent/25 shadow-lg my-1"
                          >
                            <div className="bg-white rounded-2xl p-5 sm:p-6 border border-navy/10 shadow-sm mb-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                              <div>
                                <div className="flex flex-wrap items-center gap-2 mb-2">
                                  {cat.greenChemistry && (
                                    <span className="inline-flex items-center gap-1 text-xs font-bold px-3 py-1 rounded-full bg-tealAccent/15 text-tealAccent border border-tealAccent/30">
                                      <Leaf size={13} aria-hidden="true" />
                                      {copy.badge}
                                    </span>
                                  )}
                                  <span className="text-xs font-semibold text-gray-500">
                                    {cat.products.length} {t('products.productsCountSuffix')}
                                  </span>
                                </div>
                                <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-navy">
                                  {copy.title}
                                </h2>
                                <p className="mt-1.5 text-sm sm:text-base text-gray-600 max-w-3xl">
                                  {copy.subtitle}
                                </p>
                              </div>

                              <button
                                type="button"
                                onClick={() => setActiveCategoryId(null)}
                                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-lightGray hover:bg-navy hover:text-white text-xs font-bold text-navy transition-colors self-start md:self-center shrink-0 cursor-pointer"
                              >
                                <ChevronUp size={15} />
                                <span>{t('products.hideGroup')}</span>
                              </button>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                              {cat.products.map((prod, idx) => renderProductCard(prod, cat, idx))}
                            </div>
                          </motion.div>
                        )}
                      </Fragment>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </>
  );
}
