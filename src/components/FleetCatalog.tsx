import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, RotateCcw, Search, SlidersHorizontal } from 'lucide-react';
import { CarCategory, CarVehicle, Currency, Language, PageId } from '../types';
import { FLEET_VEHICLES } from '../data/fleetData';
import { translations } from '../data/translations';
import { CarCard } from './CarCard';

interface FleetCatalogProps {
  lang: Language;
  currency: Currency;
  mode: 'preview' | 'full';
  onViewDetails: (car: CarVehicle) => void;
  onBookNow: (car: CarVehicle) => void;
  onNavigate: (page: PageId) => void;
}

type PriceFilter = 'all' | 'under60' | '60to160' | 'over160';
type SortOption = 'featured' | 'low-high' | 'high-low';

export const FleetCatalog: React.FC<FleetCatalogProps> = ({
  lang,
  currency,
  mode,
  onViewDetails,
  onBookNow,
  onNavigate,
}) => {
  const t = translations[lang];
  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  const [selectedCategory, setSelectedCategory] = useState<'All' | CarCategory>('All');
  const [selectedBrand, setSelectedBrand] = useState<string>('All');
  const [priceFilter, setPriceFilter] = useState<PriceFilter>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const brands = useMemo(() => {
    const unique = Array.from(new Set(FLEET_VEHICLES.map((v) => v.brand)));
    return unique.sort();
  }, []);

  const filteredCars = useMemo(() => {
    let list = FLEET_VEHICLES.filter((car) => {
      if (selectedCategory !== 'All' && car.category !== selectedCategory) return false;
      if (selectedBrand !== 'All' && car.brand !== selectedBrand) return false;
      if (priceFilter === 'under60' && car.dailyPriceUsd >= 60) return false;
      if (priceFilter === '60to160' && (car.dailyPriceUsd < 60 || car.dailyPriceUsd > 160)) return false;
      if (priceFilter === 'over160' && car.dailyPriceUsd <= 160) return false;

      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const haystack = `${car.brand} ${car.model} ${car.modelAr} ${car.category}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === 'low-high') {
      list = [...list].sort((a, b) => a.dailyPriceUsd - b.dailyPriceUsd);
    } else if (sortBy === 'high-low') {
      list = [...list].sort((a, b) => b.dailyPriceUsd - a.dailyPriceUsd);
    }

    return list;
  }, [selectedCategory, selectedBrand, priceFilter, searchQuery, sortBy]);

  const categories: ('All' | CarCategory)[] = ['All', 'Economy', 'Sedan', 'SUV', 'Luxury'];

  const resetFilters = () => {
    setSelectedCategory('All');
    setSelectedBrand('All');
    setPriceFilter('all');
    setSearchQuery('');
    setSortBy('featured');
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#946C00] mb-1.5">
            {t.fleet.sectionKicker}
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111111]">
            {t.fleet.sectionTitle}
          </h2>
          <p className="mt-2 text-sm sm:text-base text-neutral-600 max-w-2xl">
            {t.fleet.sectionSubtitle}
          </p>
        </div>

        {mode === 'preview' && (
          <button
            type="button"
            onClick={() => {
              onNavigate('fleet');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#111111] hover:text-[#946C00] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>{t.fleet.viewAll}</span>
            <ArrowIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Category Filter Bar + Extended Filters */}
      <div className="mb-8 space-y-4">
        {/* Interactive Category Segmented Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex flex-wrap items-center gap-1.5 rounded-xl bg-neutral-100 p-1">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat;
              const label =
                cat === 'All' ? t.fleet.allCategories : t.fleet.categories[cat];
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'bg-white text-[#111111] shadow-xs'
                      : 'text-neutral-600 hover:text-[#111111]'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 text-xs text-neutral-500">
            <SlidersHorizontal className="h-3.5 w-3.5 text-[#D6A000]" aria-hidden="true" />
            <span className="tabular-nums font-medium">
              {filteredCars.length}{' '}
              {lang === 'ar' ? 'سيارة متاحة' : filteredCars.length === 1 ? 'vehicle' : 'vehicles'}
            </span>
          </div>
        </div>

        {/* Full Filter Controls (Brand, Price, Search, Sort) */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 rounded-2xl border border-neutral-200 bg-[#FAFAFA] p-4">
          {/* Search */}
          <div className="relative">
            <Search
              className={`pointer-events-none absolute top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400 ${
                lang === 'ar' ? 'right-3' : 'left-3'
              }`}
              aria-hidden="true"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.fleet.searchPlaceholder}
              className={`h-10 w-full rounded-xl border border-neutral-300 bg-white text-sm text-[#111111] placeholder:text-neutral-400 focus:border-[#D6A000] focus:outline-none ${
                lang === 'ar' ? 'pr-9 pl-3' : 'pl-9 pr-3'
              }`}
            />
          </div>

          {/* Brand Filter */}
          <div>
            <select
              value={selectedBrand}
              onChange={(e) => setSelectedBrand(e.target.value)}
              aria-label={t.fleet.allBrands}
              className="h-10 w-full rounded-xl border border-neutral-300 bg-white px-3 text-sm text-[#111111] focus:border-[#D6A000] focus:outline-none"
            >
              <option value="All">{t.fleet.allBrands}</option>
              {brands.map((brand) => (
                <option key={brand} value={brand}>
                  {brand}
                </option>
              ))}
            </select>
          </div>

          {/* Price Filter */}
          <div>
            <select
              value={priceFilter}
              onChange={(e) => setPriceFilter(e.target.value as PriceFilter)}
              aria-label={t.fleet.allPrices}
              className="h-10 w-full rounded-xl border border-neutral-300 bg-white px-3 text-sm text-[#111111] focus:border-[#D6A000] focus:outline-none"
            >
              <option value="all">{t.fleet.allPrices}</option>
              <option value="under60">{t.fleet.priceUnder60}</option>
              <option value="60to160">{t.fleet.price60to160}</option>
              <option value="over160">{t.fleet.priceOver160}</option>
            </select>
          </div>

          {/* Sort */}
          <div>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              aria-label={t.fleet.sortLabel}
              className="h-10 w-full rounded-xl border border-neutral-300 bg-white px-3 text-sm text-[#111111] focus:border-[#D6A000] focus:outline-none"
            >
              <option value="featured">{t.fleet.sortFeatured}</option>
              <option value="low-high">{t.fleet.sortLowHigh}</option>
              <option value="high-low">{t.fleet.sortHighLow}</option>
            </select>
          </div>
        </div>
      </div>

      {/* Fleet Grid */}
      {filteredCars.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredCars.map((car) => (
            <CarCard
              key={car.id}
              car={car}
              lang={lang}
              currency={currency}
              onViewDetails={onViewDetails}
              onBookNow={onBookNow}
            />
          ))}

          {/* 6th Architectural Card in 3x2 Grid for Corporate & Custom Requests */}
          {filteredCars.length === 5 && (
            <div className="flex flex-col justify-between rounded-2xl border border-[#D6A000]/45 bg-[#FDF8E7] p-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#946C00] mb-2">
                  {lang === 'ar' ? 'خدمة خاصة للشركات' : 'Bespoke Dispatch'}
                </p>
                <h3 className="text-xl font-bold text-[#111111] tracking-tight mb-3">
                  {t.fleet.customCardTitle}
                </h3>
                <p className="text-sm text-neutral-700 leading-relaxed">
                  {t.fleet.customCardBody}
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#D6A000]/25">
                <button
                  type="button"
                  onClick={() => {
                    onNavigate('contact');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl bg-[#111111] px-4 text-xs font-semibold text-white hover:bg-neutral-800 transition-colors cursor-pointer"
                >
                  <span>{t.fleet.customCardCta}</span>
                  <ArrowIcon className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="rounded-2xl border border-neutral-200 bg-[#FAFAFA] px-6 py-12 text-center">
          <h3 className="text-lg font-bold text-[#111111] mb-2">
            {t.fleet.noResultsTitle}
          </h3>
          <p className="text-sm text-neutral-600 mb-5">{t.fleet.noResultsBody}</p>
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-2 rounded-xl bg-[#D6A000] px-4 py-2.5 text-xs font-bold text-[#111111] hover:bg-[#B88800] transition-colors cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.fleet.resetFilters}</span>
          </button>
        </div>
      )}
    </section>
  );
};
