import React, { useState } from 'react';
import { Mail, Phone, Menu, X, Globe, User } from 'lucide-react';
import { Currency, Language, PageId } from '../types';
import { translations } from '../data/translations';

interface HeaderProps {
  lang: Language;
  currency: Currency;
  activePage: PageId;
  userEmail: string | null;
  onNavigate: (page: PageId) => void;
  onToggleLanguage: () => void;
  onToggleCurrency: () => void;
  onOpenLogin: () => void;
}

export const KayanLogo: React.FC<{ lang: Language; inverted?: boolean }> = ({ lang, inverted = false }) => {
  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <svg
        width="34"
        height="34"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="36"
          height="36"
          rx="9"
          fill={inverted ? '#D6A000' : '#111111'}
        />
        <path
          d="M11 9.5V26.5M11 18L22.5 9.5M14.5 15.5L24 26.5"
          stroke={inverted ? '#111111' : '#D6A000'}
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span
        className={`text-xl font-bold tracking-tight ${
          inverted ? 'text-white' : 'text-[#111111]'
        }`}
      >
        {lang === 'ar' ? 'كيان' : 'KAYAN'}
      </span>
    </span>
  );
};

export const Header: React.FC<HeaderProps> = ({
  lang,
  currency,
  activePage,
  userEmail,
  onNavigate,
  onToggleLanguage,
  onToggleCurrency,
  onOpenLogin,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = translations[lang];

  const navItems: { id: PageId; label: string }[] = [
    { id: 'home', label: t.nav.home },
    { id: 'fleet', label: t.nav.fleet },
    { id: 'contact', label: t.nav.contact },
    { id: 'about', label: t.nav.about },
    { id: 'wedding', label: t.nav.wedding },
    { id: 'blogs', label: t.nav.blogs },
    { id: 'airport', label: t.nav.airport },
  ];

  const handleNavClick = (page: PageId) => {
    onNavigate(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white shadow-xs">
      {/* Top Golden Contact Bar */}
      <div className="bg-[#D6A000] text-[#111111]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5 text-xs font-medium sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 sm:gap-6 min-w-0">
            <a
              href="mailto:info@kayancarrent.com"
              className="inline-flex items-center gap-1.5 hover:underline focus-visible:outline-2 focus-visible:outline-[#111111] rounded truncate"
            >
              <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="truncate">{t.topBar.email}</span>
            </a>
            <a
              href="tel:+201002228899"
              dir="ltr"
              className="hidden sm:inline-flex items-center gap-1.5 hover:underline focus-visible:outline-2 focus-visible:outline-[#111111] rounded whitespace-nowrap shrink-0 tabular-nums"
            >
              <Phone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{t.topBar.phone}</span>
            </a>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onToggleCurrency}
              className="px-2 py-0.5 rounded text-xs font-semibold hover:bg-black/10 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              aria-label={lang === 'ar' ? 'تغيير العملة' : 'Switch currency'}
            >
              {currency}
            </button>
            <span className="h-3 w-px bg-black/25" aria-hidden="true" />
            <button
              type="button"
              onClick={onToggleLanguage}
              className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-xs font-semibold hover:bg-black/10 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Globe className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{t.topBar.langSwitch}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main White Navigation Bar */}
      <div className="border-b border-neutral-200 bg-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Left: Kayan Logo */}
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D6A000] rounded-lg"
            aria-label={t.brandFull}
          >
            <KayanLogo lang={lang} />
          </button>

          {/* Center: Desktop Nav Links */}
          <nav
            aria-label={lang === 'ar' ? 'القائمة الرئيسية' : 'Main Navigation'}
            className="hidden lg:flex items-center gap-6"
          >
            {navItems.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`relative py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'text-[#111111] font-semibold'
                      : 'text-neutral-600 hover:text-[#111111]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      className="absolute inset-x-0 bottom-0 h-0.5 bg-[#D6A000] rounded-full"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right: Log In Button & Mobile Menu Toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenLogin}
              className="inline-flex items-center gap-2 rounded-lg border border-[#D6A000] bg-[#D6A000] px-4 py-2 text-sm font-semibold text-[#111111] hover:bg-[#B88800] hover:border-[#B88800] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <User className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{userEmail ? t.nav.account : t.nav.login}</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg border border-neutral-200 text-neutral-700 hover:bg-neutral-100 transition-colors cursor-pointer"
              aria-expanded={mobileMenuOpen}
              aria-label={lang === 'ar' ? 'فتح القائمة' : 'Toggle menu'}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-neutral-200 bg-white px-4 py-3 sm:px-6">
          <nav className="flex flex-col gap-1">
            {navItems.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#FDF8E7] text-[#111111] font-semibold'
                      : 'text-neutral-700 hover:bg-neutral-50'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && <span className="h-2 w-2 rounded-full bg-[#D6A000]" aria-hidden="true" />}
                </button>
              );
            })}
            <div className="mt-2 pt-2 border-t border-neutral-100 flex items-center justify-between text-xs text-neutral-600 px-3 py-1">
              <a href="tel:+201002228899" dir="ltr" className="inline-flex items-center gap-1.5 font-medium tabular-nums">
                <Phone className="h-3.5 w-3.5 text-[#D6A000]" />
                <span>{t.topBar.phone}</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
