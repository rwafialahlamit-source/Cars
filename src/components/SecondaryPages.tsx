import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Phone,
  Plane,
  Sparkles,
} from 'lucide-react';
import { BlogArticle, CarVehicle, Currency, Language } from '../types';
import { BLOG_ARTICLES, FLEET_VEHICLES } from '../data/fleetData';
import { translations } from '../data/translations';
import { formatPrice } from '../utils/pricing';
import { CarCard } from './CarCard';

export const AboutPage: React.FC<{ lang: Language }> = ({ lang }) => {
  const t = translations[lang];

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-12">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#946C00] mb-2">
          {t.about.kicker}
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#111111] text-balance mb-4">
          {t.about.title}
        </h1>
        <p className="text-base sm:text-lg text-neutral-600 leading-relaxed">
          {t.about.lead}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-7 overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-100">
          <img
            src="/src/assets/images/car_mercedes_eclass_1796644918773.jpg"
            alt={t.about.title}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover min-h-[280px]"
          />
        </div>
        <div className="lg:col-span-5 flex flex-col justify-center rounded-2xl border border-neutral-200 bg-[#FAFAFA] p-6 sm:p-8 space-y-4">
          <h2 className="text-xl font-bold text-[#111111]">{t.about.storyTitle}</h2>
          {t.about.storyBody.map((para, idx) => (
            <p key={idx} className="text-sm text-neutral-600 leading-relaxed">
              {para}
            </p>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {t.about.pillars.map((pillar, i) => (
          <div
            key={pillar.title}
            className="rounded-2xl border border-neutral-200 bg-white p-6"
          >
            <span className="block text-sm font-bold text-[#946C00] tabular-nums mb-2">
              0{i + 1}.
            </span>
            <h3 className="text-lg font-bold text-[#111111] mb-2">{pillar.title}</h3>
            <p className="text-sm text-neutral-600 leading-relaxed">{pillar.desc}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {t.trust.stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-neutral-200 bg-[#FDF8E7] p-5"
          >
            <p className="text-2xl sm:text-3xl font-bold text-[#111111] tabular-nums">
              {stat.value}
            </p>
            <p className="mt-1.5 text-xs sm:text-sm text-neutral-700">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export const WeddingCarsPage: React.FC<{
  lang: Language;
  currency: Currency;
  onViewDetails: (car: CarVehicle) => void;
  onBookNow: (car: CarVehicle) => void;
}> = ({ lang, currency, onViewDetails, onBookNow }) => {
  const t = translations[lang];
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [venue, setVenue] = useState('');
  const [date, setDate] = useState('2026-12-24');
  const [vehicle, setVehicle] = useState('Mercedes-Benz S500 Maybach Line');

  const weddingFleet = FLEET_VEHICLES.filter((car) => car.isWeddingReady);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-14">
      {/* Banner */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-center space-y-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#946C00]">
            {t.wedding.kicker}
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#111111] text-balance">
            {t.wedding.title}
          </h1>
          <p className="text-base text-neutral-600 leading-relaxed">
            {t.wedding.subtitle}
          </p>
        </div>
        <div className="lg:col-span-6 overflow-hidden rounded-2xl border border-neutral-200 bg-[#F5F4F0]">
          <img
            src="/src/assets/images/car_mercedes_sclass_1796644919346.jpg"
            alt={t.wedding.title}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover min-h-[280px]"
          />
        </div>
      </div>

      {/* Curated Wedding Packages */}
      <div>
        <h2 className="text-2xl font-bold text-[#111111] mb-6">
          {t.wedding.packagesTitle}
        </h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {t.wedding.packages.map((pkg, idx) => (
            <div
              key={pkg.name}
              className={`flex flex-col justify-between rounded-2xl border p-6 ${
                idx === 1
                  ? 'border-[#D6A000] bg-[#FDF8E7]'
                  : 'border-neutral-200 bg-white'
              }`}
            >
              <div>
                <p className="text-xs font-medium text-neutral-500 mb-1">{pkg.hours}</p>
                <h3 className="text-lg font-bold text-[#111111] mb-3">{pkg.name}</h3>
                <p className="text-2xl font-bold text-[#111111] tabular-nums mb-5">
                  {formatPrice(pkg.priceUsd, currency, lang)}
                </p>
                <ul className="space-y-2.5 text-sm text-neutral-700">
                  {pkg.includes.map((inc) => (
                    <li key={inc} className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-[#D6A000] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <button
                type="button"
                onClick={() => {
                  const el = document.getElementById('wedding-booking-form');
                  el?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="mt-6 inline-flex h-10 w-full items-center justify-center rounded-xl bg-[#D6A000] px-4 text-xs font-bold text-[#111111] hover:bg-[#B88800] transition-colors cursor-pointer"
              >
                {t.wedding.submitCta}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Wedding-Ready Vehicles */}
      <div>
        <h2 className="text-2xl font-bold text-[#111111] mb-6">
          {lang === 'ar' ? 'سيارات الزفاف المتاحة' : 'Wedding-Ready Vehicles'}
        </h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {weddingFleet.map((car) => (
            <CarCard
              key={car.id}
              car={car}
              lang={lang}
              currency={currency}
              onViewDetails={onViewDetails}
              onBookNow={onBookNow}
            />
          ))}
        </div>
      </div>

      {/* Wedding Request Form */}
      <div
        id="wedding-booking-form"
        className="rounded-2xl border-2 border-[#D6A000] bg-white p-6 sm:p-8"
      >
        <div className="max-w-2xl mb-6">
          <h2 className="text-2xl font-bold text-[#111111] mb-1.5">
            {t.wedding.formTitle}
          </h2>
          <p className="text-sm text-neutral-600">{t.wedding.formSubtitle}</p>
        </div>

        {submitted ? (
          <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-5 flex items-start gap-3 text-emerald-900">
            <CheckCircle2 className="h-5 w-5 text-emerald-700 shrink-0 mt-0.5" />
            <p className="text-sm font-medium">{t.wedding.successMsg}</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={t.wedding.namePlaceholder}
              className="h-11 rounded-xl border border-neutral-300 px-3 text-sm focus:border-[#D6A000] focus:outline-none"
            />
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder={t.wedding.phonePlaceholder}
              className="h-11 rounded-xl border border-neutral-300 px-3 text-sm focus:border-[#D6A000] focus:outline-none"
            />
            <input
              type="text"
              required
              value={venue}
              onChange={(e) => setVenue(e.target.value)}
              placeholder={t.wedding.venuePlaceholder}
              className="h-11 rounded-xl border border-neutral-300 px-3 text-sm focus:border-[#D6A000] focus:outline-none"
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                type="date"
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
                aria-label={t.wedding.dateLabel}
                className="h-11 rounded-xl border border-neutral-300 px-3 text-sm tabular-nums focus:border-[#D6A000] focus:outline-none"
              />
              <select
                value={vehicle}
                onChange={(e) => setVehicle(e.target.value)}
                aria-label={t.wedding.vehicleSelect}
                className="h-11 rounded-xl border border-neutral-300 px-3 text-sm focus:border-[#D6A000] focus:outline-none"
              >
                {weddingFleet.map((c) => (
                  <option key={c.id} value={`${c.brand} ${c.model}`}>
                    {lang === 'ar' ? `${c.brand} ${c.modelAr}` : `${c.brand} ${c.model}`}
                  </option>
                ))}
              </select>
            </div>
            <div className="md:col-span-2">
              <button
                type="submit"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#D6A000] px-6 text-sm font-bold text-[#111111] hover:bg-[#B88800] transition-colors cursor-pointer"
              >
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                <span>{t.wedding.submitCta}</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
};

export const AirportRentalPage: React.FC<{
  lang: Language;
  currency: Currency;
  onViewDetails: (car: CarVehicle) => void;
  onBookNow: (car: CarVehicle) => void;
}> = ({ lang, currency, onViewDetails, onBookNow }) => {
  const t = translations[lang];
  const [flightNumber, setFlightNumber] = useState('');
  const [terminal, setTerminal] = useState('CAI T3');
  const [serviceType, setServiceType] = useState('self-drive');
  const [phone, setPhone] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const airportFleet = FLEET_VEHICLES.filter((c) => c.isAirportFeatured).slice(0, 3);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-14">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-center space-y-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#946C00]">
            {t.airport.kicker}
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#111111] text-balance">
            {t.airport.title}
          </h1>
          <p className="text-base text-neutral-600 leading-relaxed">
            {t.airport.subtitle}
          </p>
        </div>
        <div className="lg:col-span-6 overflow-hidden rounded-2xl border border-neutral-200 bg-[#F5F4F0]">
          <img
            src="/src/assets/images/car_mercedes_eclass_1796644918773.jpg"
            alt={t.airport.title}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover min-h-[280px]"
          />
        </div>
      </div>

      {/* 3 Steps */}
      <div>
        <h2 className="text-2xl font-bold text-[#111111] mb-6">
          {t.airport.stepsTitle}
        </h2>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {t.airport.steps.map((step) => (
            <div
              key={step.num}
              className="rounded-2xl border border-neutral-200 bg-[#FAFAFA] p-6"
            >
              <span className="block text-sm font-bold text-[#946C00] tabular-nums mb-2">
                {step.num}
              </span>
              <h3 className="text-lg font-bold text-[#111111] mb-2">{step.title}</h3>
              <p className="text-sm text-neutral-600 leading-relaxed">{step.body}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Terminals List + Airport Form */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-6 space-y-4">
          <h2 className="text-2xl font-bold text-[#111111]">
            {t.airport.terminalsTitle}
          </h2>
          <div className="divide-y divide-neutral-200 rounded-2xl border border-neutral-200 bg-white">
            {t.airport.terminals.map((term) => (
              <div key={term.code} className="p-4 flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-bold text-[#111111]">{term.name}</p>
                  <p className="text-xs text-neutral-600 mt-0.5">{term.time}</p>
                </div>
                <span className="text-xs font-bold text-[#946C00] tabular-nums shrink-0">
                  {term.code}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6 rounded-2xl border-2 border-[#D6A000] bg-white p-6">
          <h2 className="text-xl font-bold text-[#111111] mb-4">
            {t.airport.formTitle}
          </h2>
          {submitted ? (
            <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-5 flex items-start gap-3 text-emerald-900">
              <CheckCircle2 className="h-5 w-5 text-emerald-700 shrink-0 mt-0.5" />
              <p className="text-sm font-medium">{t.airport.airportSuccess}</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 mb-1">
                    {t.airport.terminalLabel}
                  </label>
                  <select
                    value={terminal}
                    onChange={(e) => setTerminal(e.target.value)}
                    className="h-11 w-full rounded-xl border border-neutral-300 px-3 text-sm focus:border-[#D6A000] focus:outline-none"
                  >
                    {t.airport.terminals.map((term) => (
                      <option key={term.code} value={term.code}>
                        {term.code} — {term.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 mb-1">
                    {lang === 'ar' ? 'رقم الرحلة' : 'Flight Number'}
                  </label>
                  <input
                    type="text"
                    required
                    value={flightNumber}
                    onChange={(e) => setFlightNumber(e.target.value)}
                    placeholder={t.airport.flightPlaceholder}
                    className="h-11 w-full rounded-xl border border-neutral-300 px-3 text-sm focus:border-[#D6A000] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-700 mb-1">
                  {t.airport.serviceTypeLabel}
                </label>
                <select
                  value={serviceType}
                  onChange={(e) => setServiceType(e.target.value)}
                  className="h-11 w-full rounded-xl border border-neutral-300 px-3 text-sm focus:border-[#D6A000] focus:outline-none"
                >
                  <option value="self-drive">{t.airport.selfDriveOpt}</option>
                  <option value="chauffeur">{t.airport.chauffeurOpt}</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-700 mb-1">
                  {t.modals.phone}
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+20 100 000 0000"
                  className="h-11 w-full rounded-xl border border-neutral-300 px-3 text-sm focus:border-[#D6A000] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#D6A000] px-5 text-sm font-bold text-[#111111] hover:bg-[#B88800] transition-colors cursor-pointer"
              >
                <Plane className="h-4 w-4" aria-hidden="true" />
                <span>{t.airport.submitAirport}</span>
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Recommended Airport Vehicles */}
      <div>
        <h2 className="text-2xl font-bold text-[#111111] mb-6">
          {lang === 'ar' ? 'أكثر السيارات طلباً في المطار' : 'Popular Airport Fleet'}
        </h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {airportFleet.map((car) => (
            <CarCard
              key={car.id}
              car={car}
              lang={lang}
              currency={currency}
              onViewDetails={onViewDetails}
              onBookNow={onBookNow}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export const BlogsPage: React.FC<{
  lang: Language;
  selectedArticle: BlogArticle | null;
  onSelectArticle: (article: BlogArticle | null) => void;
}> = ({ lang, selectedArticle, onSelectArticle }) => {
  const t = translations[lang];
  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;
  const BackArrowIcon = lang === 'ar' ? ArrowRight : ArrowLeft;

  if (selectedArticle) {
    const title = lang === 'ar' ? selectedArticle.titleAr : selectedArticle.titleEn;
    const category = lang === 'ar' ? selectedArticle.categoryAr : selectedArticle.categoryEn;
    const date = lang === 'ar' ? selectedArticle.dateAr : selectedArticle.dateEn;
    const readTime = lang === 'ar' ? selectedArticle.readTimeAr : selectedArticle.readTimeEn;
    const body = lang === 'ar' ? selectedArticle.bodyAr : selectedArticle.bodyEn;

    return (
      <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 space-y-6">
        <button
          type="button"
          onClick={() => onSelectArticle(null)}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#111111] hover:text-[#946C00] cursor-pointer"
        >
          <BackArrowIcon className="h-4 w-4" aria-hidden="true" />
          <span>{t.blogs.closeArticle}</span>
        </button>

        <div className="flex items-center gap-2 text-xs text-neutral-500">
          <span className="font-semibold text-[#946C00]">{category}</span>
          <span aria-hidden="true">·</span>
          <span>{date}</span>
          <span aria-hidden="true">·</span>
          <span>{readTime}</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#111111] text-balance">
          {title}
        </h1>

        <div className="aspect-[16/9] w-full overflow-hidden rounded-2xl bg-neutral-100">
          <img
            src={selectedArticle.image}
            alt={title}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
          />
        </div>

        <div className="space-y-4 text-base text-neutral-700 leading-relaxed pt-2">
          {body.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>
      </article>
    );
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-10">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#946C00] mb-2">
          {t.blogs.kicker}
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#111111] mb-3">
          {t.blogs.title}
        </h1>
        <p className="text-base text-neutral-600 leading-relaxed">
          {t.blogs.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {BLOG_ARTICLES.map((article) => (
          <article
            key={article.id}
            className="flex flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white hover:border-[#D6A000] transition-colors"
          >
            <div className="aspect-[16/10] w-full overflow-hidden bg-neutral-100">
              <img
                src={article.image}
                alt={lang === 'ar' ? article.titleAr : article.titleEn}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-1 flex-col p-5">
              <div className="flex items-center gap-2 text-xs text-neutral-500 mb-2">
                <span className="font-semibold text-[#946C00]">
                  {lang === 'ar' ? article.categoryAr : article.categoryEn}
                </span>
                <span aria-hidden="true">·</span>
                <span>{lang === 'ar' ? article.dateAr : article.dateEn}</span>
              </div>
              <h2 className="text-lg font-bold text-[#111111] leading-snug mb-2">
                {lang === 'ar' ? article.titleAr : article.titleEn}
              </h2>
              <p className="text-sm text-neutral-600 leading-relaxed mb-4 flex-1">
                {lang === 'ar' ? article.excerptAr : article.excerptEn}
              </p>
              <button
                type="button"
                onClick={() => {
                  onSelectArticle(article);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#111111] hover:text-[#946C00] cursor-pointer"
              >
                <span>{t.blogs.readArticle}</span>
                <ArrowIcon className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export const ContactPage: React.FC<{ lang: Language }> = ({ lang }) => {
  const t = translations[lang];
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState<string>(t.contact.topics[0]);
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-12">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#946C00] mb-2">
          {t.contact.kicker}
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#111111] mb-3">
          {t.contact.title}
        </h1>
        <p className="text-base text-neutral-600 leading-relaxed">
          {t.contact.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Contact Form */}
        <div className="lg:col-span-7 rounded-2xl border border-neutral-200 bg-white p-6 sm:p-8">
          <h2 className="text-xl font-bold text-[#111111] mb-5">
            {t.contact.formTitle}
          </h2>

          {sent ? (
            <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-6 space-y-2 text-emerald-900">
              <div className="flex items-center gap-2 font-bold">
                <CheckCircle2 className="h-5 w-5 text-emerald-700" />
                <span>{t.contact.sentTitle}</span>
              </div>
              <p className="text-sm">{t.contact.sentBody}</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 mb-1">
                    {t.contact.nameLabel}
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="h-11 w-full rounded-xl border border-neutral-300 px-3 text-sm focus:border-[#D6A000] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 mb-1">
                    {t.contact.emailLabel}
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="h-11 w-full rounded-xl border border-neutral-300 px-3 text-sm focus:border-[#D6A000] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 mb-1">
                    {t.contact.phoneLabel}
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="h-11 w-full rounded-xl border border-neutral-300 px-3 text-sm focus:border-[#D6A000] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 mb-1">
                    {t.contact.topicLabel}
                  </label>
                  <select
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="h-11 w-full rounded-xl border border-neutral-300 px-3 text-sm focus:border-[#D6A000] focus:outline-none"
                  >
                    {t.contact.topics.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-700 mb-1">
                  {t.contact.messageLabel}
                </label>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t.contact.messagePlaceholder}
                  className="w-full rounded-xl border border-neutral-300 p-3 text-sm focus:border-[#D6A000] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex h-11 items-center justify-center rounded-xl bg-[#D6A000] px-6 text-sm font-bold text-[#111111] hover:bg-[#B88800] transition-colors cursor-pointer"
              >
                {t.contact.sendButton}
              </button>
            </form>
          )}
        </div>

        {/* Cairo Branches & Direct Contact */}
        <div className="lg:col-span-5 space-y-5">
          <div className="rounded-2xl border border-[#D6A000]/40 bg-[#FDF8E7] p-6 space-y-3">
            <a
              href="mailto:info@kayancarrent.com"
              className="flex items-center gap-3 text-sm font-semibold text-[#111111] hover:text-[#946C00]"
            >
              <Mail className="h-4 w-4 text-[#D6A000] shrink-0" />
              <span>{t.topBar.email}</span>
            </a>
            <a
              href="tel:+201002228899"
              dir="ltr"
              className="flex items-center gap-3 text-sm font-semibold text-[#111111] hover:text-[#946C00] tabular-nums"
            >
              <Phone className="h-4 w-4 text-[#D6A000] shrink-0" />
              <span>{t.topBar.phone}</span>
            </a>
          </div>

          <div className="rounded-2xl border border-neutral-200 bg-[#FAFAFA] p-6 space-y-5">
            <h2 className="text-lg font-bold text-[#111111]">
              {t.contact.branchesTitle}
            </h2>
            {t.contact.branches.map((branch) => (
              <div key={branch.name} className="space-y-1 border-b border-neutral-200 last:border-b-0 pb-4 last:pb-0">
                <p className="text-sm font-bold text-[#111111]">{branch.name}</p>
                <p className="flex items-start gap-2 text-xs text-neutral-600">
                  <MapPin className="h-3.5 w-3.5 text-[#D6A000] shrink-0 mt-0.5" />
                  <span>{branch.address}</span>
                </p>
                <p className="flex items-center gap-2 text-xs text-neutral-500">
                  <Clock className="h-3.5 w-3.5 text-[#D6A000] shrink-0" />
                  <span>{branch.hours}</span>
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
