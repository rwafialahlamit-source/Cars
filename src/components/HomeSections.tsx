import React from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { BlogArticle, Language, PageId } from '../types';
import { BLOG_ARTICLES } from '../data/fleetData';
import { translations } from '../data/translations';

interface HomeSectionsProps {
  lang: Language;
  onNavigate: (page: PageId) => void;
  onSelectArticle: (article: BlogArticle) => void;
}

export const HomeSections: React.FC<HomeSectionsProps> = ({
  lang,
  onNavigate,
  onSelectArticle,
}) => {
  const t = translations[lang];
  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  const goToPage = (page: PageId) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Services & Mobility Capabilities */}
      <section className="border-t border-neutral-200 bg-[#FAFAFA]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#946C00] mb-1.5">
              {t.services.kicker}
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111111] text-balance">
              {t.services.title}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {t.services.items.map((item) => (
              <div
                key={item.num}
                className="flex flex-col justify-between rounded-2xl border border-neutral-200 bg-white p-6 transition-colors hover:border-[#D6A000]"
              >
                <div>
                  <span className="block text-sm font-bold text-[#946C00] tabular-nums mb-2">
                    {item.num}
                  </span>
                  <h3 className="text-lg font-bold text-[#111111] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-neutral-600 leading-relaxed">
                    {item.body}
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-neutral-100">
                  <button
                    type="button"
                    onClick={() => goToPage(item.page)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#111111] hover:text-[#946C00] transition-colors cursor-pointer"
                  >
                    <span>{item.cta}</span>
                    <ArrowIcon className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Operational Trust & Client Proof */}
      <section className="border-t border-neutral-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#946C00] mb-1.5">
              {t.trust.kicker}
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111111] text-balance">
              {t.trust.title}
            </h2>
          </div>

          {/* 4-Column Quantitative Strip */}
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 mb-10">
            {t.trust.stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-neutral-200 bg-[#FAFAFA] p-5"
              >
                <p className="text-2xl sm:text-3xl font-bold text-[#111111] tabular-nums">
                  {stat.value}
                </p>
                <p className="mt-1.5 text-xs sm:text-sm text-neutral-600">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          {/* Attributable Cairo Client Testimonials */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {t.trust.testimonials.map((item) => (
              <blockquote
                key={item.name}
                className="rounded-2xl border border-neutral-200 bg-white p-6 flex flex-col justify-between"
              >
                <p className="text-sm sm:text-base text-neutral-700 leading-relaxed mb-5">
                  “{item.quote}”
                </p>
                <footer className="pt-4 border-t border-neutral-100">
                  <p className="text-sm font-bold text-[#111111]">{item.name}</p>
                  <p className="text-xs text-neutral-500 mt-0.5">{item.role}</p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial Travel & Driving Blogs Preview */}
      <section className="border-t border-neutral-200 bg-[#FAFAFA]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#946C00] mb-1.5">
                {t.blogs.kicker}
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111111]">
                {t.blogs.title}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => goToPage('blogs')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#111111] hover:text-[#946C00] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>{lang === 'ar' ? 'عرض جميع المقالات' : 'All Guides'}</span>
              <ArrowIcon className="h-4 w-4" aria-hidden="true" />
            </button>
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
                    <span>{lang === 'ar' ? article.readTimeAr : article.readTimeEn}</span>
                  </div>
                  <h3 className="text-base font-bold text-[#111111] leading-snug mb-2">
                    {lang === 'ar' ? article.titleAr : article.titleEn}
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed mb-4 flex-1">
                    {lang === 'ar' ? article.excerptAr : article.excerptEn}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectArticle(article);
                      goToPage('blogs');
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
        </div>
      </section>
    </>
  );
};
