import Head from 'next/head';
import Link from 'next/link';
import Script from 'next/script';
import { useRouter } from 'next/router';
import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle2,
  AlertCircle,
  FileText,
  HelpCircle,
  X,
  Map,
} from 'lucide-react';
import { useLanguage } from '@/utils/LanguageContext';

const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || '';
const GOOGLE_MAPS_EMBED_URL =
  process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL ||
  'https://maps.google.com/maps?q=G%C3%BCzelyurt+Mah.+5781+Sk.+Yunusemre+Manisa&t=&z=14&ie=UTF8&iwloc=&output=embed';
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactPage() {
  const router = useRouter();
  const { language, t } = useLanguage();

  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    kvkkAccepted: false,
    website: '', // honeypot
  });

  const [prefillInfo, setPrefillInfo] = useState(null);
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [errorMessage, setErrorMessage] = useState('');
  const [mapConsent, setMapConsent] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState('');
  const turnstileRef = useRef(null);

  // Auto-populate form when arriving from a product card ("Teklif İste" or "Soru Sor")
  useEffect(() => {
    if (!router.isReady) return;
    const { type, product, category } = router.query;
    if (typeof product === 'string' && product.trim()) {
      const safeType = type === 'question' ? 'question' : 'quote';
      const safeCat = typeof category === 'string' && category.trim() ? category.trim() : 'DOV Endüstriyel';
      const subjectFn =
        safeType === 'question' ? t('contact.prefillQuestionSubject') : t('contact.prefillQuoteSubject');
      const messageFn =
        safeType === 'question' ? t('contact.prefillQuestionMessage') : t('contact.prefillQuoteMessage');

      setFormData((prev) => ({
        ...prev,
        subject: typeof subjectFn === 'function' ? subjectFn(product) : product,
        message: typeof messageFn === 'function' ? messageFn(product, safeCat) : '',
      }));
      setPrefillInfo({ type: safeType, product, category: safeCat });
    }
  }, [router.isReady, router.query, language, t]);

  // Register Turnstile callback if site key is enabled
  useEffect(() => {
    if (!TURNSTILE_SITE_KEY) return;
    window.onDovTurnstileSuccess = (token) => setTurnstileToken(token);
    window.onDovTurnstileExpired = () => setTurnstileToken('');
    return () => {
      delete window.onDovTurnstileSuccess;
      delete window.onDovTurnstileExpired;
    };
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    if (status === 'error') {
      setStatus('idle');
      setErrorMessage('');
    }
  };

  const clearPrefill = () => {
    setPrefillInfo(null);
    setFormData((prev) => ({ ...prev, subject: '', message: '' }));
    router.replace('/contact', undefined, { shallow: true });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === 'loading') return;

    if (formData.name.trim().length < 2) {
      setStatus('error');
      setErrorMessage(t('contact.errName'));
      return;
    }
    if (!EMAIL_REGEX.test(formData.email.trim())) {
      setStatus('error');
      setErrorMessage(t('contact.errEmail'));
      return;
    }
    if (formData.subject.trim().length < 2) {
      setStatus('error');
      setErrorMessage(t('contact.errSubject'));
      return;
    }
    if (formData.message.trim().length < 10) {
      setStatus('error');
      setErrorMessage(t('contact.errMessage'));
      return;
    }
    if (!formData.kvkkAccepted) {
      setStatus('error');
      setErrorMessage(t('contact.errKvkk'));
      return;
    }
    if (TURNSTILE_SITE_KEY && !turnstileToken) {
      setStatus('error');
      setErrorMessage(t('contact.errTurnstile'));
      return;
    }

    setStatus('loading');
    setErrorMessage('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          turnstileToken,
        }),
      });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || t('contact.errGeneric'));
      }

      setStatus('success');
      setPrefillInfo(null);
      setFormData({
        name: '',
        company: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
        kvkkAccepted: false,
        website: '',
      });
      setTurnstileToken('');
      if (typeof window !== 'undefined' && window.turnstile) {
        window.turnstile.reset();
      }
    } catch (err) {
      setStatus('error');
      setErrorMessage(err.message || t('contact.errGeneric'));
    }
  };

  return (
    <>
      <Head>
        <title>{t('contact.pageTitle')}</title>
        <meta name="description" content={t('contact.metaDesc')} />
        <meta property="og:title" content={t('contact.pageTitle')} />
        <meta property="og:description" content={t('contact.metaDesc')} />
      </Head>

      {TURNSTILE_SITE_KEY && (
        <Script
          src="https://challenges.cloudflare.com/turnstile/v0/api.js"
          strategy="afterInteractive"
        />
      )}

      {/* Page Header */}
      <section className="bg-navy py-14 sm:py-20 border-b border-white/10 relative overflow-hidden">
        <div className="absolute inset-0 bg-molecular-grid opacity-40 pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight"
          >
            {t('contact.heroTitle')}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-gray-300 text-base sm:text-lg max-w-2xl mx-auto"
          >
            {t('contact.heroSubtitle')}
          </motion.p>
        </div>
      </section>

      {/* Contact Grid */}
      <section className="py-12 sm:py-16 bg-lightGray overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left Info Panel */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-5 space-y-6"
            >
              <div className="bg-navy text-white rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
                <div className="absolute -bottom-16 -right-16 w-56 h-56 rounded-full bg-tealAccent/20 blur-2xl pointer-events-none" />
                <h2 className="text-2xl font-bold mb-6">{t('contact.infoTitle')}</h2>

                <div className="space-y-5 text-sm">
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-tealAccent/20 text-emeraldBright flex items-center justify-center shrink-0">
                      <MapPin size={18} />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-gray-400">
                        {t('contact.addressLabel')}
                      </p>
                      <p className="mt-0.5 text-gray-100 leading-relaxed">
                        {t('contact.addressValue')}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-tealAccent/20 text-emeraldBright flex items-center justify-center shrink-0">
                      <Phone size={18} />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-gray-400">
                        {t('contact.phoneLabel')}
                      </p>
                      <a
                        href="tel:+902362331553"
                        className="mt-0.5 block text-white font-semibold hover:text-emeraldBright transition-colors"
                      >
                        +90 236 233 15 53
                      </a>
                      <p className="text-xs text-gray-400 mt-1">
                        {t('contact.pbxLabel')}: +90 236 233 01 61
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-tealAccent/20 text-emeraldBright flex items-center justify-center shrink-0">
                      <Mail size={18} />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-gray-400">
                        {t('contact.emailLabel')}
                      </p>
                      <a
                        href="mailto:info@dov.com.tr"
                        className="mt-0.5 block text-white font-semibold hover:text-emeraldBright transition-colors"
                      >
                        info@dov.com.tr
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-tealAccent/20 text-emeraldBright flex items-center justify-center shrink-0">
                      <Clock size={18} />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-gray-400">
                        {t('contact.hoursLabel')}
                      </p>
                      <p className="mt-0.5 text-gray-100">{t('contact.hoursValue')}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Privacy-First Google Maps Consent Box */}
              <div className="bg-white rounded-3xl overflow-hidden border border-navy/10 shadow-sm">
                <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
                  <h3 className="font-bold text-navy text-sm flex items-center gap-2">
                    <Map size={16} className="text-tealAccent" />
                    <span>{t('contact.mapTitle')}</span>
                  </h3>
                </div>

                {mapConsent ? (
                  <iframe
                    title="DOV Endüstriyel Manisa Konumu"
                    src={GOOGLE_MAPS_EMBED_URL}
                    className="w-full h-64 border-0 grayscale hover:grayscale-0 transition-all duration-700"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                ) : (
                  <div className="p-8 text-center bg-lightGray/60 space-y-3">
                    <div className="w-12 h-12 rounded-2xl bg-tealAccent/10 text-tealAccent flex items-center justify-center mx-auto">
                      <MapPin size={22} />
                    </div>
                    <h4 className="font-bold text-navy text-sm">{t('contact.mapConsentTitle')}</h4>
                    <p className="text-xs text-gray-600 leading-relaxed max-w-xs mx-auto">
                      {t('contact.mapConsentDesc')}
                    </p>
                    <button
                      type="button"
                      onClick={() => setMapConsent(true)}
                      className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-navy hover:bg-tealAccent text-white text-xs font-bold transition-colors cursor-pointer"
                    >
                      {t('contact.mapConsentBtn')}
                    </button>
                  </div>
                )}
              </div>
            </motion.div>

            {/* Right Form Panel */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 md:p-10 shadow-xl border border-navy/5"
            >
              <h2 className="text-2xl font-extrabold text-navy mb-2">{t('contact.formTitle')}</h2>

              {/* Auto-prefill indicator banner when redirected from a product card */}
              <AnimatePresence>
                {prefillInfo && status !== 'success' && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className={`mb-6 mt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3 px-4 py-3 rounded-2xl border text-xs sm:text-sm font-semibold ${
                      prefillInfo.type === 'quote'
                        ? 'bg-orangeAccent/10 border-orangeAccent/30 text-orangeAccent'
                        : 'bg-tealAccent/10 border-tealAccent/30 text-tealAccent'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      {prefillInfo.type === 'quote' ? (
                        <FileText size={16} />
                      ) : (
                        <HelpCircle size={16} />
                      )}
                      <span>
                        {prefillInfo.type === 'quote'
                          ? t('contact.prefillQuoteBanner')
                          : t('contact.prefillQuestionBanner')}
                        : <strong>{prefillInfo.product}</strong>
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={clearPrefill}
                      className="inline-flex items-center gap-1 text-xs underline opacity-80 hover:opacity-100 cursor-pointer shrink-0"
                    >
                      <X size={14} />
                      <span>{t('contact.prefillReset')}</span>
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

              <AnimatePresence mode="wait">
                {status === 'success' ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="py-12 text-center space-y-4"
                  >
                    <div className="w-16 h-16 rounded-full bg-tealAccent/15 text-tealAccent flex items-center justify-center mx-auto">
                      <CheckCircle2 size={36} />
                    </div>
                    <h3 className="text-2xl font-extrabold text-navy">
                      {t('contact.successTitle')}
                    </h3>
                    <p className="text-gray-600 max-w-md mx-auto">{t('contact.successDesc')}</p>
                    <button
                      type="button"
                      onClick={() => setStatus('idle')}
                      className="mt-4 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-navy hover:bg-tealAccent text-white text-sm font-bold transition-colors cursor-pointer"
                    >
                      {t('contact.sendAnother')}
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-5 mt-6"
                    noValidate
                  >
                    {/* Honeypot field (hidden from real users) */}
                    <div className="hidden" aria-hidden="true">
                      <label htmlFor="website">Website</label>
                      <input
                        id="website"
                        name="website"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={formData.website}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="name" className="block text-xs font-bold text-navy mb-1.5">
                          {t('contact.nameLabel')}
                        </label>
                        <input
                          id="name"
                          name="name"
                          type="text"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          placeholder={t('contact.namePlaceholder')}
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-lightGray/50 focus:bg-white focus:border-tealAccent focus:ring-2 focus:ring-tealAccent/20 outline-none text-sm transition-all"
                        />
                      </div>

                      <div>
                        <label htmlFor="company" className="block text-xs font-bold text-navy mb-1.5">
                          {t('contact.companyLabel')}
                        </label>
                        <input
                          id="company"
                          name="company"
                          type="text"
                          value={formData.company}
                          onChange={handleChange}
                          placeholder={t('contact.companyPlaceholder')}
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-lightGray/50 focus:bg-white focus:border-tealAccent focus:ring-2 focus:ring-tealAccent/20 outline-none text-sm transition-all"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="email" className="block text-xs font-bold text-navy mb-1.5">
                          {t('contact.emailInputLabel')}
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          placeholder={t('contact.emailPlaceholder')}
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-lightGray/50 focus:bg-white focus:border-tealAccent focus:ring-2 focus:ring-tealAccent/20 outline-none text-sm transition-all"
                        />
                      </div>

                      <div>
                        <label htmlFor="phone" className="block text-xs font-bold text-navy mb-1.5">
                          {t('contact.phoneInputLabel')}
                        </label>
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder={t('contact.phonePlaceholder')}
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-lightGray/50 focus:bg-white focus:border-tealAccent focus:ring-2 focus:ring-tealAccent/20 outline-none text-sm transition-all"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="subject" className="block text-xs font-bold text-navy mb-1.5">
                        {t('contact.subjectLabel')}
                      </label>
                      <input
                        id="subject"
                        name="subject"
                        type="text"
                        required
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder={t('contact.subjectPlaceholder')}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-lightGray/50 focus:bg-white focus:border-tealAccent focus:ring-2 focus:ring-tealAccent/20 outline-none text-sm transition-all"
                      />
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-xs font-bold text-navy mb-1.5">
                        {t('contact.messageLabel')}
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={5}
                        required
                        value={formData.message}
                        onChange={handleChange}
                        placeholder={t('contact.messagePlaceholder')}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-lightGray/50 focus:bg-white focus:border-tealAccent focus:ring-2 focus:ring-tealAccent/20 outline-none text-sm transition-all resize-y"
                      />
                    </div>

                    {/* KVKK Consent */}
                    <label className="flex items-start gap-3 cursor-pointer text-xs text-gray-600 leading-relaxed">
                      <input
                        type="checkbox"
                        name="kvkkAccepted"
                        checked={formData.kvkkAccepted}
                        onChange={handleChange}
                        className="mt-0.5 h-4 w-4 rounded border-gray-300 text-tealAccent focus:ring-tealAccent"
                      />
                      <span>
                        {t('contact.kvkkPrefix')}
                        <Link
                          href="/kvkk"
                          className="text-tealAccent font-semibold hover:underline"
                        >
                          {t('contact.kvkkLink')}
                        </Link>
                        {t('contact.kvkkSuffix')}
                      </span>
                    </label>

                    {/* Optional Cloudflare Turnstile */}
                    {TURNSTILE_SITE_KEY && (
                      <div
                        ref={turnstileRef}
                        className="cf-turnstile"
                        data-sitekey={TURNSTILE_SITE_KEY}
                        data-callback="onDovTurnstileSuccess"
                        data-expired-callback="onDovTurnstileExpired"
                      />
                    )}

                    {/* Error Alert */}
                    {status === 'error' && errorMessage && (
                      <div className="flex items-start gap-2.5 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs sm:text-sm">
                        <AlertCircle size={18} className="shrink-0 mt-0.5" />
                        <span>{errorMessage}</span>
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={status === 'loading'}
                      className="w-full inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-orangeAccent hover:bg-orangeAccent/90 disabled:opacity-60 text-white font-bold text-sm sm:text-base shadow-lg shadow-orangeAccent/25 transition-all duration-300 hover:-translate-y-0.5 cursor-pointer"
                    >
                      <Send size={17} />
                      <span>
                        {status === 'loading' ? t('contact.submittingBtn') : t('contact.submitBtn')}
                      </span>
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
