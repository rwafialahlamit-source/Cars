import React from 'react';
import { Phone, MessageCircle } from 'lucide-react';
import { Language } from '../types';

interface FloatingContactButtonsProps {
  lang: Language;
}

export const FloatingContactButtons: React.FC<FloatingContactButtonsProps> = ({ lang }) => {
  return (
    <div
      className="fixed right-4 bottom-5 z-40 flex flex-col gap-3"
      aria-label={lang === 'ar' ? 'أزرار التواصل السريع' : 'Quick Contact Buttons'}
    >
      {/* Golden Phone Call Button */}
      <a
        href="tel:+201002228899"
        aria-label={lang === 'ar' ? 'اتصل بكيان لتأجير السيارات' : 'Call Kayan Car Rent'}
        title={lang === 'ar' ? 'اتصل بنا: +20 100 222 8899' : 'Call +20 100 222 8899'}
        className="flex h-12 w-12 items-center justify-center rounded-full bg-[#D6A000] text-[#111111] shadow-lg shadow-black/15 hover:bg-[#B88800] hover:scale-105 transition-transform focus-visible:outline-2 focus-visible:outline-[#111111]"
      >
        <Phone className="h-5 w-5" aria-hidden="true" />
      </a>

      {/* Green WhatsApp Button */}
      <a
        href="https://wa.me/201002228899"
        target="_blank"
        rel="noopener noreferrer"
        aria-label={lang === 'ar' ? 'تواصل عبر واتساب' : 'Chat on WhatsApp'}
        title={lang === 'ar' ? 'واتساب: +20 100 222 8899' : 'WhatsApp +20 100 222 8899'}
        className="flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/15 hover:bg-[#1FB857] hover:scale-105 transition-transform focus-visible:outline-2 focus-visible:outline-[#111111]"
      >
        <MessageCircle className="h-5 w-5" aria-hidden="true" />
      </a>
    </div>
  );
};
