import React, { useState } from 'react';
import { Check, CheckCircle2, Fuel, Luggage, Settings2, ShieldCheck, Users, X } from 'lucide-react';
import {
  BookingSearchState,
  CarVehicle,
  Currency,
  Language,
  ReservationRecord,
} from '../types';
import { CAIRO_LOCATIONS } from '../data/fleetData';
import { translations } from '../data/translations';
import { calculateRentalDays, formatPrice, isPromoValid } from '../utils/pricing';

interface CarDetailsModalProps {
  car: CarVehicle | null;
  lang: Language;
  currency: Currency;
  booking: BookingSearchState;
  onClose: () => void;
  onBookCar: (car: CarVehicle, mode: 'self-drive' | 'chauffeur') => void;
}

export const CarDetailsModal: React.FC<CarDetailsModalProps> = ({
  car,
  lang,
  currency,
  booking,
  onClose,
  onBookCar,
}) => {
  const [serviceMode, setServiceMode] = useState<'self-drive' | 'chauffeur'>('self-drive');
  if (!car) return null;

  const t = translations[lang];
  const days = calculateRentalDays(booking.pickupDate, booking.dropoffDate);
  const dailyRate =
    car.dailyPriceUsd + (serviceMode === 'chauffeur' ? car.chauffeurExtraUsd : 0);
  const subtotal = dailyRate * days;
  const hasPromo = isPromoValid(booking.promoCode);
  const total = hasPromo ? subtotal * 0.9 : subtotal;

  const displayName = lang === 'ar' ? `${car.brand} ${car.modelAr}` : `${car.brand} ${car.model}`;
  const description = lang === 'ar' ? car.descriptionAr : car.descriptionEn;
  const features = lang === 'ar' ? car.featuresAr : car.featuresEn;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={displayName}
    >
      <div className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl border border-neutral-200">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-neutral-200 bg-white px-6 py-4">
          <h3 className="text-lg font-bold text-[#111111]">{displayName}</h3>
          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'ar' ? 'إغلاق' : 'Close'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-neutral-500 hover:bg-neutral-100 hover:text-[#111111] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div className="aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#F5F4F0]">
            <img
              src={car.image}
              alt={displayName}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>

          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-[#946C00] mb-2">
              <span>{t.fleet.categories[car.category]}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{car.year}</span>
            </div>
            <p className="text-sm text-neutral-600 leading-relaxed">{description}</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 rounded-xl bg-[#FAFAFA] border border-neutral-200 p-4 text-xs">
            <div className="flex items-center gap-2 text-neutral-700">
              <Settings2 className="h-4 w-4 text-[#D6A000] shrink-0" />
              <span>{t.fleet.transmission[car.transmission]}</span>
            </div>
            <div className="flex items-center gap-2 text-neutral-700">
              <Users className="h-4 w-4 text-[#D6A000] shrink-0" />
              <span className="tabular-nums">{car.seats} {t.fleet.seats}</span>
            </div>
            <div className="flex items-center gap-2 text-neutral-700">
              <Fuel className="h-4 w-4 text-[#D6A000] shrink-0" />
              <span>{t.fleet.fuel[car.fuelType]}</span>
            </div>
            <div className="flex items-center gap-2 text-neutral-700">
              <Luggage className="h-4 w-4 text-[#D6A000] shrink-0" />
              <span className="tabular-nums">
                {car.luggage} {lang === 'ar' ? 'حقائب' : 'Bags'}
              </span>
            </div>
          </div>

          {/* Features */}
          <div>
            <h4 className="text-sm font-bold text-[#111111] mb-3">
              {lang === 'ar' ? 'المميزات والتجهيزات' : 'Included Features'}
            </h4>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-neutral-700">
              {features.map((feat) => (
                <li key={feat} className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-[#D6A000] shrink-0" aria-hidden="true" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Mode Selector */}
          <div className="rounded-xl border border-neutral-200 p-4 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <span className="text-sm font-bold text-[#111111]">{t.modals.serviceMode}</span>
              <div className="inline-flex rounded-xl bg-neutral-100 p-1">
                <button
                  type="button"
                  onClick={() => setServiceMode('self-drive')}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                    serviceMode === 'self-drive'
                      ? 'bg-white text-[#111111] shadow-xs'
                      : 'text-neutral-600'
                  }`}
                >
                  {t.modals.selfDrive}
                </button>
                <button
                  type="button"
                  onClick={() => setServiceMode('chauffeur')}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                    serviceMode === 'chauffeur'
                      ? 'bg-white text-[#111111] shadow-xs'
                      : 'text-neutral-600'
                  }`}
                >
                  {t.modals.withChauffeur} (+{formatPrice(car.chauffeurExtraUsd, currency, lang)})
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-neutral-100">
              <div>
                <p className="text-xs text-neutral-500">
                  {t.modals.durationSummary} ({days} {days === 1 ? t.modals.dayWord : t.modals.daysWord})
                </p>
                {hasPromo && (
                  <p className="text-xs font-medium text-emerald-700 mt-0.5">
                    {t.modals.promoSavings}
                  </p>
                )}
              </div>
              <p className="text-2xl font-bold text-[#111111] tabular-nums">
                {formatPrice(total, currency, lang)}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onBookCar(car, serviceMode)}
            className="inline-flex h-12 w-full items-center justify-center rounded-xl bg-[#D6A000] px-6 text-sm font-bold text-[#111111] hover:bg-[#B88800] transition-colors cursor-pointer"
          >
            {t.modals.reserveNow}
          </button>
        </div>
      </div>
    </div>
  );
};

interface BookingCheckoutModalProps {
  car: CarVehicle | null;
  initialMode: 'self-drive' | 'chauffeur';
  lang: Language;
  currency: Currency;
  booking: BookingSearchState;
  onClose: () => void;
  onConfirmReservation: (record: ReservationRecord) => void;
}

export const BookingCheckoutModal: React.FC<BookingCheckoutModalProps> = ({
  car,
  initialMode,
  lang,
  currency,
  booking,
  onClose,
  onConfirmReservation,
}) => {
  const [serviceMode, setServiceMode] = useState<'self-drive' | 'chauffeur'>(initialMode);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [confirmedRef, setConfirmedRef] = useState<string | null>(null);

  if (!car) return null;

  const t = translations[lang];
  const days = calculateRentalDays(booking.pickupDate, booking.dropoffDate);
  const dailyRate =
    car.dailyPriceUsd + (serviceMode === 'chauffeur' ? car.chauffeurExtraUsd : 0);
  const subtotal = dailyRate * days;
  const hasPromo = isPromoValid(booking.promoCode);
  const totalUsd = hasPromo ? subtotal * 0.9 : subtotal;

  const displayName = lang === 'ar' ? `${car.brand} ${car.modelAr}` : `${car.brand} ${car.model}`;
  const pickupLocObj = CAIRO_LOCATIONS.find((l) => l.id === booking.pickupLocation);
  const dropoffLocObj = booking.dropoffDifferent
    ? CAIRO_LOCATIONS.find((l) => l.id === booking.dropoffLocation)
    : pickupLocObj;

  const pickupLabel = pickupLocObj ? (lang === 'ar' ? pickupLocObj.ar : pickupLocObj.en) : booking.pickupLocation;
  const dropoffLabel = dropoffLocObj ? (lang === 'ar' ? dropoffLocObj.ar : dropoffLocObj.en) : pickupLabel;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const refId = `KYN-${Math.floor(100000 + Math.random() * 900000)}`;
    setConfirmedRef(refId);
    onConfirmReservation({
      id: refId,
      carName: displayName,
      pickupLocation: pickupLabel,
      dropoffLocation: dropoffLabel,
      pickupDate: booking.pickupDate,
      dropoffDate: booking.dropoffDate,
      serviceMode,
      totalUsd,
      status: lang === 'ar' ? 'مؤكد' : 'Confirmed',
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={t.modals.checkoutTitle}
    >
      <div className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white shadow-2xl border border-neutral-200">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-neutral-200 bg-white px-6 py-4">
          <h3 className="text-lg font-bold text-[#111111]">
            {confirmedRef ? t.modals.bookingConfirmedTitle : t.modals.checkoutTitle}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'ar' ? 'إغلاق' : 'Close'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-neutral-500 hover:bg-neutral-100 hover:text-[#111111] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6">
          {confirmedRef ? (
            <div className="text-center space-y-4 py-4">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <h4 className="text-xl font-bold text-[#111111]">
                {t.modals.bookingConfirmedTitle}
              </h4>
              <p className="text-sm text-neutral-600 leading-relaxed max-w-md mx-auto">
                {t.modals.bookingConfirmedBody}
              </p>
              <div className="rounded-xl border border-[#D6A000] bg-[#FDF8E7] p-4 text-sm">
                <p className="text-xs text-neutral-600 mb-1">{t.modals.referenceLabel}</p>
                <p className="text-lg font-bold text-[#111111] tabular-nums" dir="ltr">
                  {confirmedRef}
                </p>
                <p className="mt-2 text-xs text-neutral-700">
                  {displayName} · {formatPrice(totalUsd, currency, lang)}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-11 w-full items-center justify-center rounded-xl bg-[#111111] px-5 text-sm font-semibold text-white hover:bg-neutral-800 cursor-pointer"
              >
                {lang === 'ar' ? 'تم' : 'Done'}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Summary Box */}
              <div className="rounded-xl bg-[#FAFAFA] border border-neutral-200 p-4 space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-sm text-[#111111]">{displayName}</span>
                  <span className="font-bold text-base text-[#111111] tabular-nums">
                    {formatPrice(totalUsd, currency, lang)}
                  </span>
                </div>
                <p className="text-neutral-600">
                  {pickupLabel} → {dropoffLabel}
                </p>
                <p className="text-neutral-500 tabular-nums">
                  {booking.pickupDate} ({booking.pickupTime}) — {booking.dropoffDate} ({booking.dropoffTime})
                </p>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-neutral-700">{t.modals.serviceMode}</span>
                <div className="inline-flex rounded-lg bg-neutral-100 p-1">
                  <button
                    type="button"
                    onClick={() => setServiceMode('self-drive')}
                    className={`rounded-md px-3 py-1 text-xs font-semibold cursor-pointer ${
                      serviceMode === 'self-drive' ? 'bg-white text-[#111111] shadow-xs' : 'text-neutral-600'
                    }`}
                  >
                    {t.modals.selfDrive}
                  </button>
                  <button
                    type="button"
                    onClick={() => setServiceMode('chauffeur')}
                    className={`rounded-md px-3 py-1 text-xs font-semibold cursor-pointer ${
                      serviceMode === 'chauffeur' ? 'bg-white text-[#111111] shadow-xs' : 'text-neutral-600'
                    }`}
                  >
                    {t.modals.withChauffeur}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-700 mb-1">
                  {t.modals.fullName}
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="h-11 w-full rounded-xl border border-neutral-300 px-3 text-sm focus:border-[#D6A000] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 mb-1">
                    {t.modals.email}
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="h-11 w-full rounded-xl border border-neutral-300 px-3 text-sm focus:border-[#D6A000] focus:outline-none"
                  />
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
                    className="h-11 w-full rounded-xl border border-neutral-300 px-3 text-sm focus:border-[#D6A000] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-700 mb-1">
                  {t.modals.notes}
                </label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full rounded-xl border border-neutral-300 p-3 text-sm focus:border-[#D6A000] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#D6A000] px-6 text-sm font-bold text-[#111111] hover:bg-[#B88800] transition-colors cursor-pointer"
              >
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                <span>{t.modals.confirmBooking}</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

interface LoginModalProps {
  open: boolean;
  lang: Language;
  currency: Currency;
  userEmail: string | null;
  reservations: ReservationRecord[];
  onClose: () => void;
  onLogin: (email: string) => void;
  onLogout: () => void;
}

export const LoginModal: React.FC<LoginModalProps> = ({
  open,
  lang,
  currency,
  userEmail,
  reservations,
  onClose,
  onLogin,
  onLogout,
}) => {
  const [emailInput, setEmailInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');

  if (!open) return null;
  const t = translations[lang];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput.trim()) return;
    onLogin(emailInput.trim());
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={t.modals.loginTitle}
    >
      <div className="relative w-full max-w-md rounded-2xl bg-white shadow-2xl border border-neutral-200 overflow-hidden">
        <div className="flex items-center justify-between border-b border-neutral-200 px-6 py-4">
          <h3 className="text-lg font-bold text-[#111111]">
            {userEmail ? t.nav.account : t.modals.loginTitle}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'ar' ? 'إغلاق' : 'Close'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-neutral-500 hover:bg-neutral-100 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6">
          {userEmail ? (
            <div className="space-y-5">
              <div className="rounded-xl bg-[#FDF8E7] border border-[#D6A000]/40 p-4">
                <p className="text-xs text-neutral-600">{lang === 'ar' ? 'مسجل الدخول باسم' : 'Signed in as'}</p>
                <p className="text-sm font-bold text-[#111111] mt-0.5">{userEmail}</p>
              </div>

              <div>
                <h4 className="text-sm font-bold text-[#111111] mb-2.5">
                  {t.modals.myBookingsTitle}
                </h4>
                {reservations.length === 0 ? (
                  <p className="text-xs text-neutral-500">{t.modals.noBookingsYet}</p>
                ) : (
                  <div className="space-y-2.5 max-h-52 overflow-y-auto">
                    {reservations.map((res) => (
                      <div
                        key={res.id}
                        className="rounded-xl border border-neutral-200 p-3 text-xs space-y-1"
                      >
                        <div className="flex items-center justify-between font-bold text-[#111111]">
                          <span>{res.carName}</span>
                          <span className="tabular-nums">{formatPrice(res.totalUsd, currency, lang)}</span>
                        </div>
                        <p className="text-neutral-600">{res.pickupLocation}</p>
                        <div className="flex items-center justify-between text-neutral-500 tabular-nums">
                          <span>{res.id}</span>
                          <span>{res.status}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => {
                  onLogout();
                  onClose();
                }}
                className="inline-flex h-10 w-full items-center justify-center rounded-xl border border-neutral-300 text-xs font-semibold text-[#111111] hover:bg-neutral-100 cursor-pointer"
              >
                {t.modals.signOutBtn}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <p className="text-sm text-neutral-600">{t.modals.loginSubtitle}</p>
              <div>
                <label className="block text-xs font-semibold text-neutral-700 mb-1">
                  {t.modals.email}
                </label>
                <input
                  type="email"
                  required
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  placeholder="guest@example.com"
                  className="h-11 w-full rounded-xl border border-neutral-300 px-3 text-sm focus:border-[#D6A000] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-neutral-700 mb-1">
                  {t.modals.passwordLabel}
                </label>
                <input
                  type="password"
                  required
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  placeholder="••••••••"
                  className="h-11 w-full rounded-xl border border-neutral-300 px-3 text-sm focus:border-[#D6A000] focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="inline-flex h-11 w-full items-center justify-center rounded-xl bg-[#D6A000] px-5 text-sm font-bold text-[#111111] hover:bg-[#B88800] transition-colors cursor-pointer"
              >
                {t.modals.signInBtn}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

interface LegalModalProps {
  type: 'privacy' | 'terms' | null;
  lang: Language;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({ type, lang, onClose }) => {
  if (!type) return null;
  const t = translations[lang];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
    >
      <div className="relative max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl border border-neutral-200">
        <div className="flex items-center justify-between border-b border-neutral-200 pb-4 mb-4">
          <h3 className="text-lg font-bold text-[#111111]">
            {type === 'privacy' ? t.modals.privacyTitle : t.modals.termsTitle}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'ar' ? 'إغلاق' : 'Close'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-neutral-500 hover:bg-neutral-100 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-3 text-sm text-neutral-600 leading-relaxed">
          {type === 'privacy' ? (
            lang === 'ar' ? (
              <>
                <p>تلتزم كيان لتأجير السيارات بحماية بياناتك الشخصية المستخدمة في إتمام حجوزات السيارات وتنسيق الاستلام من المطار أو القاهرة.</p>
                <p>نجمع فقط معلومات الاتصال الأساسية وتفاصيل رخصة القيادة أو الرحلة الجوية عند تأكيد الحجز، ولا نقوم ببيع أو مشاركة بيانات العملاء مع جهات تسويقية خارجية.</p>
                <p>لأي استفسارات حول الخصوصية، تواصل معنا عبر info@kayancarrent.com.</p>
              </>
            ) : (
              <>
                <p>Kayan Car Rent respects your privacy and safeguards personal details submitted for Cairo vehicle reservations, airport deliveries, and chauffeur dispatches.</p>
                <p>Contact information, driving license verification, and flight numbers are used strictly to fulfill your rental agreement and coordinate roadside or terminal support.</p>
                <p>For data access or deletion requests, email info@kayancarrent.com.</p>
              </>
            )
          ) : lang === 'ar' ? (
            <>
              <p>يتطلب استئجار السيارات للقيادة الذاتية تقديم بطاقة هوية سارية أو جواز سفر ورخصة قيادة معترف بها في مصر، والحد الأدنى لعمر السائق ٢١ عاماً.</p>
              <p>تشمل الأسعار اليومية الصيانة الدورية والتأمين الأساسي، مع سياسة كيلومترات واضحة لكل فئة يتم تأكيدها قبل الاستلام.</p>
              <p>يمكن تعديل أو إلغاء الحجوزات مجاناً قبل موعد الاستلام بـ ٢٤ ساعة عبر التواصل مع مكتب حجوزات القاهرة.</p>
            </>
          ) : (
            <>
              <p>Self-drive rentals require a valid driver's license (Egyptian or International Driving Permit) and passport or national ID. Minimum renter age is 21 years.</p>
              <p>All daily rates include scheduled maintenance and standard coverage, with explicit daily mileage allowances confirmed prior to dispatch.</p>
              <p>Reservations may be modified or cancelled without penalty up to 24 hours prior to the scheduled Cairo pick-up time.</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
