import React, { useState } from 'react';
import { Calendar, Clock, MapPin, Search, Tag, CheckCircle2, ArrowRight, ArrowLeft } from 'lucide-react';
import { BookingSearchState, Language, PageId } from '../types';
import { CAIRO_LOCATIONS, HERO_IMAGE } from '../data/fleetData';
import { translations } from '../data/translations';
import { isPromoValid } from '../utils/pricing';

interface HeroBookingSectionProps {
  lang: Language;
  booking: BookingSearchState;
  onBookingChange: (next: BookingSearchState) => void;
  onFindCars: () => void;
  onNavigate: (page: PageId) => void;
}

const TIME_SLOTS = [
  '00:00', '01:00', '02:00', '03:00', '04:00', '05:00',
  '06:00', '07:00', '08:00', '09:00', '10:00', '11:00',
  '12:00', '13:00', '14:00', '15:00', '16:00', '17:00',
  '18:00', '19:00', '20:00', '21:00', '22:00', '23:00',
];

export const HeroBookingSection: React.FC<HeroBookingSectionProps> = ({
  lang,
  booking,
  onBookingChange,
  onFindCars,
  onNavigate,
}) => {
  const [showPromo, setShowPromo] = useState(Boolean(booking.promoCode));
  const [imgError, setImgError] = useState(false);
  const t = translations[lang];
  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  const promoHasInput = booking.promoCode.trim().length > 0;
  const promoValid = isPromoValid(booking.promoCode);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onFindCars();
  };

  return (
    <section className="mx-auto max-w-7xl px-4 pt-5 pb-12 sm:px-6 lg:px-8">
      {/* Cinematic Cairo Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-[#111111] min-h-[460px] md:min-h-[540px] flex items-center">
        {!imgError ? (
          <img
            src={HERO_IMAGE}
            alt={
              lang === 'ar'
                ? 'قيادة سيارة فاخرة في القاهرة ليلاً على كورنيش النيل'
                : 'Driving a car at night along the Nile in Cairo'
            }
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-[#18181B] via-[#111111] to-[#292107]" />
        )}

        {/* Measured Dark Contrast Scrim */}
        <div
          className={`absolute inset-0 ${
            lang === 'ar'
              ? 'bg-gradient-to-l from-black/85 via-black/60 to-black/30'
              : 'bg-gradient-to-r from-black/85 via-black/60 to-black/30'
          }`}
          aria-hidden="true"
        />

        {/* Hero Copy */}
        <div className="relative z-10 w-full px-6 py-16 pb-28 sm:px-12 md:py-20 md:pb-32 max-w-3xl">
          <p className="text-sm sm:text-base font-semibold tracking-wide text-[#F0BE2E] mb-3">
            {t.hero.secondaryHeadline}
          </p>
          <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-bold tracking-tight text-white leading-[1.12] text-balance mb-5">
            {t.hero.mainHeadline}
          </h1>
          <p className="text-base sm:text-lg text-neutral-200 leading-relaxed max-w-2xl mb-7">
            {t.hero.description}
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('fleet')}
              className="inline-flex items-center gap-2 rounded-xl bg-[#D6A000] px-5 py-3 text-sm font-semibold text-[#111111] hover:bg-[#B88800] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>{t.hero.exploreCta}</span>
              <ArrowIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('airport')}
              className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 backdrop-blur-xs px-5 py-3 text-sm font-semibold text-white hover:bg-white/20 transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>{t.hero.airportCta}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Car Booking Widget Anchored at Bottom of Hero */}
      <div className="relative z-20 mx-auto -mt-16 sm:-mt-20 max-w-6xl px-2 sm:px-6">
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border-2 border-[#D6A000] bg-white p-5 sm:p-6 shadow-xl shadow-black/8"
        >
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12 items-end">
            {/* Pick-up Location */}
            <div className={booking.dropoffDifferent ? 'lg:col-span-3' : 'lg:col-span-4'}>
              <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-neutral-700">
                <MapPin className="h-3.5 w-3.5 text-[#D6A000] shrink-0" aria-hidden="true" />
                <span>{t.booking.pickupLocation}</span>
              </label>
              <select
                value={booking.pickupLocation}
                onChange={(e) =>
                  onBookingChange({ ...booking, pickupLocation: e.target.value })
                }
                className="w-full h-11 rounded-xl border border-neutral-300 bg-white px-3 text-sm text-[#111111] focus:border-[#D6A000] focus:outline-none focus:ring-2 focus:ring-[#D6A000]/25"
              >
                {CAIRO_LOCATIONS.map((loc) => (
                  <option key={loc.id} value={loc.id}>
                    {lang === 'ar' ? loc.ar : loc.en}
                  </option>
                ))}
              </select>
            </div>

            {/* Conditional Drop-off Location */}
            {booking.dropoffDifferent && (
              <div className="lg:col-span-3">
                <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-neutral-700">
                  <MapPin className="h-3.5 w-3.5 text-[#D6A000] shrink-0" aria-hidden="true" />
                  <span>{t.booking.dropoffLocation}</span>
                </label>
                <select
                  value={booking.dropoffLocation}
                  onChange={(e) =>
                    onBookingChange({ ...booking, dropoffLocation: e.target.value })
                  }
                  className="w-full h-11 rounded-xl border border-neutral-300 bg-white px-3 text-sm text-[#111111] focus:border-[#D6A000] focus:outline-none focus:ring-2 focus:ring-[#D6A000]/25"
                >
                  {CAIRO_LOCATIONS.map((loc) => (
                    <option key={loc.id} value={loc.id}>
                      {lang === 'ar' ? loc.ar : loc.en}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Pick-up Date */}
            <div className={booking.dropoffDifferent ? 'lg:col-span-2' : 'lg:col-span-2'}>
              <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-neutral-700">
                <Calendar className="h-3.5 w-3.5 text-[#D6A000] shrink-0" aria-hidden="true" />
                <span>{t.booking.pickupDate}</span>
              </label>
              <input
                type="date"
                value={booking.pickupDate}
                onChange={(e) =>
                  onBookingChange({ ...booking, pickupDate: e.target.value })
                }
                className="w-full h-11 rounded-xl border border-neutral-300 bg-white px-3 text-sm text-[#111111] tabular-nums focus:border-[#D6A000] focus:outline-none focus:ring-2 focus:ring-[#D6A000]/25"
              />
            </div>

            {/* Pick-up Time */}
            <div className="lg:col-span-1">
              <label className="mb-1.5 flex items-center gap-1 text-xs font-semibold text-neutral-700">
                <Clock className="h-3.5 w-3.5 text-[#D6A000] shrink-0" aria-hidden="true" />
                <span className="truncate">{t.booking.pickupTime}</span>
              </label>
              <select
                value={booking.pickupTime}
                onChange={(e) =>
                  onBookingChange({ ...booking, pickupTime: e.target.value })
                }
                dir="ltr"
                className="w-full h-11 rounded-xl border border-neutral-300 bg-white px-2 text-sm text-[#111111] tabular-nums focus:border-[#D6A000] focus:outline-none focus:ring-2 focus:ring-[#D6A000]/25"
              >
                {TIME_SLOTS.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
            </div>

            {/* Drop-off Date */}
            <div className={booking.dropoffDifferent ? 'lg:col-span-2' : 'lg:col-span-2'}>
              <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-neutral-700">
                <Calendar className="h-3.5 w-3.5 text-[#D6A000] shrink-0" aria-hidden="true" />
                <span>{t.booking.dropoffDate}</span>
              </label>
              <input
                type="date"
                min={booking.pickupDate}
                value={booking.dropoffDate}
                onChange={(e) =>
                  onBookingChange({ ...booking, dropoffDate: e.target.value })
                }
                className="w-full h-11 rounded-xl border border-neutral-300 bg-white px-3 text-sm text-[#111111] tabular-nums focus:border-[#D6A000] focus:outline-none focus:ring-2 focus:ring-[#D6A000]/25"
              />
            </div>

            {/* Drop-off Time */}
            <div className="lg:col-span-1">
              <label className="mb-1.5 flex items-center gap-1 text-xs font-semibold text-neutral-700">
                <Clock className="h-3.5 w-3.5 text-[#D6A000] shrink-0" aria-hidden="true" />
                <span className="truncate">{t.booking.dropoffTime}</span>
              </label>
              <select
                value={booking.dropoffTime}
                onChange={(e) =>
                  onBookingChange({ ...booking, dropoffTime: e.target.value })
                }
                dir="ltr"
                className="w-full h-11 rounded-xl border border-neutral-300 bg-white px-2 text-sm text-[#111111] tabular-nums focus:border-[#D6A000] focus:outline-none focus:ring-2 focus:ring-[#D6A000]/25"
              >
                {TIME_SLOTS.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
            </div>

            {/* Find Your Car CTA */}
            <div className={booking.dropoffDifferent ? 'md:col-span-2 lg:col-span-12 xl:col-span-2' : 'md:col-span-2 lg:col-span-2'}>
              <button
                type="submit"
                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#D6A000] px-4 text-sm font-bold text-[#111111] hover:bg-[#B88800] transition-colors cursor-pointer whitespace-nowrap"
              >
                <Search className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{t.booking.findYourCar}</span>
              </button>
            </div>
          </div>

          {/* Secondary Row: Drop off at a different location + Promo code */}
          <div className="mt-4 pt-3.5 border-t border-neutral-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <label className="inline-flex items-center gap-2.5 text-sm text-neutral-700 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={booking.dropoffDifferent}
                onChange={(e) =>
                  onBookingChange({
                    ...booking,
                    dropoffDifferent: e.target.checked,
                  })
                }
                className="h-4 w-4 rounded border-neutral-300 accent-[#D6A000] cursor-pointer"
              />
              <span className="font-medium">{t.booking.dropoffDifferent}</span>
            </label>

            <div className="flex flex-wrap items-center gap-3">
              {!showPromo ? (
                <button
                  type="button"
                  onClick={() => setShowPromo(true)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#946C00] hover:text-[#111111] transition-colors cursor-pointer"
                >
                  <Tag className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.booking.promoToggle}</span>
                </button>
              ) : (
                <div className="flex items-center gap-2">
                  <div className="relative">
                    <input
                      type="text"
                      value={booking.promoCode}
                      onChange={(e) =>
                        onBookingChange({ ...booking, promoCode: e.target.value })
                      }
                      placeholder={t.booking.promoPlaceholder}
                      className="h-9 w-48 rounded-lg border border-neutral-300 px-3 text-xs font-medium text-[#111111] placeholder:text-neutral-400 focus:border-[#D6A000] focus:outline-none"
                    />
                  </div>
                  {promoHasInput && (
                    <span
                      className={`inline-flex items-center gap-1 text-xs font-medium ${
                        promoValid ? 'text-emerald-700' : 'text-neutral-500'
                      }`}
                    >
                      {promoValid && <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />}
                      <span>{promoValid ? t.booking.promoApplied : t.booking.promoInvalid}</span>
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>
        </form>
      </div>
    </section>
  );
};
