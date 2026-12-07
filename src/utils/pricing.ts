import { Currency, Language } from '../types';

export const USD_TO_EGP = 49.5;

export function calculateRentalDays(pickupDate: string, dropoffDate: string): number {
  if (!pickupDate || !dropoffDate) return 3;
  const start = new Date(pickupDate);
  const end = new Date(dropoffDate);
  const diffMs = end.getTime() - start.getTime();
  const days = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
  return Number.isFinite(days) && days > 0 ? days : 1;
}

export function formatPrice(amountUsd: number, currency: Currency, lang: Language): string {
  if (currency === 'EGP') {
    const egp = Math.round(amountUsd * USD_TO_EGP);
    const formatted = egp.toLocaleString(lang === 'ar' ? 'ar-EG' : 'en-US');
    return lang === 'ar' ? `${formatted} ج.م` : `${formatted} EGP`;
  }
  const formatted = Math.round(amountUsd).toLocaleString(lang === 'ar' ? 'ar-EG' : 'en-US');
  return `$${formatted}`;
}

export function isPromoValid(code: string): boolean {
  const normalized = code.trim().toUpperCase();
  return normalized === 'KAYAN10' || normalized === 'CAIRO10' || normalized === 'WELCOME10';
}
