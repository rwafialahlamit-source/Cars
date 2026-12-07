import React, { useState } from 'react';
import { Car, Fuel, Settings2, Users } from 'lucide-react';
import { CarVehicle, Currency, Language } from '../types';
import { translations } from '../data/translations';
import { formatPrice } from '../utils/pricing';

interface CarCardProps {
  car: CarVehicle;
  lang: Language;
  currency: Currency;
  onViewDetails: (car: CarVehicle) => void;
  onBookNow: (car: CarVehicle) => void;
}

export const CarCard: React.FC<CarCardProps> = ({
  car,
  lang,
  currency,
  onViewDetails,
  onBookNow,
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const t = translations[lang];
  const displayName = lang === 'ar' ? `${car.brand} ${car.modelAr}` : `${car.brand} ${car.model}`;

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white transition-all duration-200 hover:border-[#D6A000] hover:shadow-md">
      {/* Vehicle Studio Image */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F5F4F0]">
        {!imgFailed ? (
          <img
            src={car.image}
            alt={`${displayName} ${car.year}`}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-neutral-100 to-neutral-200 text-neutral-500">
            <Car className="h-10 w-10 text-[#D6A000]" aria-hidden="true" />
            <span className="text-sm font-medium">{displayName}</span>
          </div>
        )}
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-5">
        {/* Clean Unboxed Metadata */}
        <div className="flex items-center gap-2 text-xs font-medium text-neutral-500 mb-1.5">
          <span className="text-[#946C00] font-semibold">
            {t.fleet.categories[car.category]}
          </span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{car.year}</span>
        </div>

        <h3 className="text-lg font-bold text-[#111111] tracking-tight mb-3">
          {displayName}
        </h3>

        {/* Specifications Row */}
        <div className="grid grid-cols-3 gap-2 border-y border-neutral-100 py-3 text-xs text-neutral-600 mb-4">
          <div className="flex items-center gap-1.5 min-w-0">
            <Settings2 className="h-3.5 w-3.5 text-[#D6A000] shrink-0" aria-hidden="true" />
            <span className="truncate">{t.fleet.transmission[car.transmission]}</span>
          </div>
          <div className="flex items-center gap-1.5 min-w-0">
            <Users className="h-3.5 w-3.5 text-[#D6A000] shrink-0" aria-hidden="true" />
            <span className="truncate tabular-nums">
              {car.seats} {t.fleet.seats}
            </span>
          </div>
          <div className="flex items-center gap-1.5 min-w-0">
            <Fuel className="h-3.5 w-3.5 text-[#D6A000] shrink-0" aria-hidden="true" />
            <span className="truncate">{t.fleet.fuel[car.fuelType]}</span>
          </div>
        </div>

        {/* Price + Actions */}
        <div className="mt-auto space-y-4">
          <div className="flex items-baseline justify-between">
            <div className="flex items-baseline gap-1.5">
              <span className="text-2xl font-bold text-[#111111] tabular-nums">
                {formatPrice(car.dailyPriceUsd, currency, lang)}
              </span>
              <span className="text-xs font-medium text-neutral-500">
                {t.fleet.perDay}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => onViewDetails(car)}
              className="inline-flex h-10 items-center justify-center rounded-xl border border-neutral-300 bg-white px-3 text-xs font-semibold text-[#111111] hover:border-[#111111] hover:bg-neutral-50 transition-colors cursor-pointer whitespace-nowrap"
            >
              {t.fleet.viewDetails}
            </button>
            <button
              type="button"
              onClick={() => onBookNow(car)}
              className="inline-flex h-10 items-center justify-center rounded-xl bg-[#D6A000] px-3 text-xs font-bold text-[#111111] hover:bg-[#B88800] transition-colors cursor-pointer whitespace-nowrap"
            >
              {t.fleet.bookNow}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};
