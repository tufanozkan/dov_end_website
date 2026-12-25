import Link from 'next/link';
import { MapPin, Phone, Mail, Clock, ArrowRight } from 'lucide-react';
import { useLanguage } from '@/utils/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy text-gray-300 border-t border-white/10 relative z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: Brand */}
          <div className="space-y-4">
            <div className="inline-block bg-white/95 px-3.5 py-2 rounded-xl shadow-sm">
              <img
                src="/logos/dov-logo.png"
                alt="DOV Endüstriyel"
                className="h-10 w-auto object-contain"
              />
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">{t('footer.desc')}</p>
            <div className="flex flex-wrap gap-2 pt-1">
              <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-tealAccent/20 text-emeraldBright border border-tealAccent/30">
                ISO 9001:2015
              </span>
              <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-tealAccent/20 text-emeraldBright border border-tealAccent/30">
                ISO 14001:2015
              </span>
            </div>
          </div>

          {/* Column 2: Contact Info */}
          <div className="space-y-4">
            <h3 className="text-white font-bold text-base tracking-wide">
              {t('footer.contactTitle')}
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin size={17} className="text-emeraldBright shrink-0 mt-0.5" aria-hidden="true" />
                <a
                  href="https://maps.google.com/?q=G%C3%BCzelyurt+Mah.+5781+Sk.+No+4/A+Yunusemre+Manisa"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors leading-relaxed"
                >
                  {t('contact.addressValue')}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone size={16} className="text-emeraldBright shrink-0" aria-hidden="true" />
                <a href="tel:+902362331553" className="hover:text-white transition-colors">
                  +90 236 233 15 53
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail size={16} className="text-emeraldBright shrink-0" aria-hidden="true" />
                <a href="mailto:info@dov.com.tr" className="hover:text-white transition-colors">
                  info@dov.com.tr
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock size={16} className="text-emeraldBright shrink-0" aria-hidden="true" />
                <span>{t('contact.hoursValue')}</span>
              </li>
            </ul>
          </div>

          {/* Column 3: Quick Links */}
          <div className="space-y-4">
            <h3 className="text-white font-bold text-base tracking-wide">
              {t('footer.linksTitle')}
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/" className="hover:text-emeraldBright transition-colors">
                  {t('nav.home')}
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-emeraldBright transition-colors">
                  {t('nav.about')}
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-emeraldBright transition-colors">
                  {t('nav.products')}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-emeraldBright transition-colors">
                  {t('nav.contact')}
                </Link>
              </li>
              <li>
                <Link href="/kvkk" className="hover:text-emeraldBright transition-colors">
                  {t('footer.kvkk')}
                </Link>
              </li>
              <li>
                <Link href="/gizlilik" className="hover:text-emeraldBright transition-colors">
                  {t('footer.privacy')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: CTA */}
          <div className="space-y-4">
            <h3 className="text-white font-bold text-base tracking-wide">
              {t('footer.ctaTitle')}
            </h3>
            <p className="text-sm text-gray-400 leading-relaxed">{t('footer.ctaDesc')}</p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-orangeAccent hover:bg-orangeAccent/90 text-white text-sm font-semibold shadow-lg shadow-orangeAccent/20 transition-all duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orangeAccent"
            >
              <span>{t('footer.ctaBtn')}</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="border-t border-white/10 bg-navyDeep">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-400">
          <p>
            © {currentYear} {t('brand.legalName')} — {t('footer.rights')}
          </p>
          <div className="flex items-center gap-5">
            <Link href="/kvkk" className="hover:text-white transition-colors">
              {t('footer.kvkk')}
            </Link>
            <Link href="/gizlilik" className="hover:text-white transition-colors">
              {t('footer.privacy')}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
