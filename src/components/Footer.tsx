import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import { Language, PageId } from '../types';
import { translations } from '../data/translations';
import { KayanLogo } from './Header';

interface FooterProps {
  lang: Language;
  onNavigate: (page: PageId) => void;
  onOpenLegal: (type: 'privacy' | 'terms') => void;
}

export const Footer: React.FC<FooterProps> = ({ lang, onNavigate, onOpenLegal }) => {
  const t = translations[lang];

  const links: { id: PageId; label: string }[] = [
    { id: 'home', label: t.nav.home },
    { id: 'fleet', label: t.nav.fleet },
    { id: 'wedding', label: t.nav.wedding },
    { id: 'airport', label: t.nav.airport },
    { id: 'blogs', label: t.nav.blogs },
    { id: 'about', label: t.nav.about },
    { id: 'contact', label: t.nav.contact },
  ];

  const handleNav = (page: PageId) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#111111] text-neutral-300 border-t border-neutral-800">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <button
              type="button"
              onClick={() => handleNav('home')}
              className="cursor-pointer"
              aria-label={t.brandFull}
            >
              <KayanLogo lang={lang} inverted />
            </button>
            <p className="text-sm text-neutral-400 leading-relaxed max-w-sm">
              {t.footer.tagline}
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-neutral-800 text-neutral-400 hover:border-[#D6A000] hover:text-[#D6A000] transition-colors"
              >
                <span className="text-xs font-bold">IG</span>
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-neutral-800 text-neutral-400 hover:border-[#D6A000] hover:text-[#D6A000] transition-colors"
              >
                <span className="text-xs font-bold">FB</span>
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-neutral-800 text-neutral-400 hover:border-[#D6A000] hover:text-[#D6A000] transition-colors"
              >
                <span className="text-xs font-bold">IN</span>
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-neutral-800 text-neutral-400 hover:border-[#D6A000] hover:text-[#D6A000] transition-colors"
              >
                <span className="text-xs font-bold">X</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-white mb-4">
              {t.footer.quickLinks}
            </h3>
            <ul className="space-y-2.5 text-sm">
              {links.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleNav(item.id)}
                    className="text-neutral-400 hover:text-[#D6A000] transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-white mb-4">
              {t.footer.contactInfo}
            </h3>
            <ul className="space-y-3 text-sm text-neutral-400">
              <li>
                <a
                  href="mailto:info@kayancarrent.com"
                  className="inline-flex items-center gap-2.5 hover:text-[#D6A000] transition-colors"
                >
                  <Mail className="h-4 w-4 text-[#D6A000] shrink-0" aria-hidden="true" />
                  <span>{t.topBar.email}</span>
                </a>
              </li>
              <li>
                <a
                  href="tel:+201002228899"
                  dir="ltr"
                  className="inline-flex items-center gap-2.5 hover:text-[#D6A000] transition-colors tabular-nums"
                >
                  <Phone className="h-4 w-4 text-[#D6A000] shrink-0" aria-hidden="true" />
                  <span>{t.topBar.phone}</span>
                </a>
              </li>
              <li className="inline-flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-[#D6A000] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{t.footer.cairoAddress}</span>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-white mb-4">
              {t.footer.legal}
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenLegal('privacy')}
                  className="text-neutral-400 hover:text-[#D6A000] transition-colors cursor-pointer"
                >
                  {t.footer.privacy}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenLegal('terms')}
                  className="text-neutral-400 hover:text-[#D6A000] transition-colors cursor-pointer"
                >
                  {t.footer.terms}
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
          <p>{t.footer.copyright}</p>
          <p className="text-neutral-500">Cairo, Egypt · info@kayancarrent.com</p>
        </div>
      </div>
    </footer>
  );
};
