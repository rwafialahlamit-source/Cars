import { useEffect, useState } from 'react';
import {
  BlogArticle,
  BookingSearchState,
  CarVehicle,
  Currency,
  Language,
  PageId,
  ReservationRecord,
} from './types';
import { Header } from './components/Header';
import { HeroBookingSection } from './components/HeroBookingSection';
import { FleetCatalog } from './components/FleetCatalog';
import { HomeSections } from './components/HomeSections';
import {
  AboutPage,
  AirportRentalPage,
  BlogsPage,
  ContactPage,
  WeddingCarsPage,
} from './components/SecondaryPages';
import { FloatingContactButtons } from './components/FloatingContactButtons';
import { Footer } from './components/Footer';
import {
  BookingCheckoutModal,
  CarDetailsModal,
  LegalModal,
  LoginModal,
} from './components/Modals';

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [currency, setCurrency] = useState<Currency>('USD');
  const [activePage, setActivePage] = useState<PageId>('home');
  const [selectedArticle, setSelectedArticle] = useState<BlogArticle | null>(null);

  const [booking, setBooking] = useState<BookingSearchState>({
    pickupLocation: 'cai-t3',
    dropoffDifferent: false,
    dropoffLocation: 'new-cairo',
    pickupDate: '2026-12-10',
    pickupTime: '14:00',
    dropoffDate: '2026-12-14',
    dropoffTime: '14:00',
    promoCode: '',
  });

  const [detailsCar, setDetailsCar] = useState<CarVehicle | null>(null);
  const [checkoutCar, setCheckoutCar] = useState<CarVehicle | null>(null);
  const [checkoutMode, setCheckoutMode] = useState<'self-drive' | 'chauffeur'>('self-drive');
  const [loginOpen, setLoginOpen] = useState(false);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [reservations, setReservations] = useState<ReservationRecord[]>([]);
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | null>(null);

  // Sync document direction and language attributes for proper RTL support
  useEffect(() => {
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang]);

  const handleNavigate = (page: PageId) => {
    setActivePage(page);
    if (page !== 'blogs') {
      setSelectedArticle(null);
    }
  };

  const handleFindCars = () => {
    setActivePage('fleet');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBookNow = (car: CarVehicle, mode: 'self-drive' | 'chauffeur' = 'self-drive') => {
    setDetailsCar(null);
    setCheckoutMode(mode);
    setCheckoutCar(car);
  };

  const handleConfirmReservation = (record: ReservationRecord) => {
    setReservations((prev) => [record, ...prev]);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#18181B]">
      <Header
        lang={lang}
        currency={currency}
        activePage={activePage}
        userEmail={userEmail}
        onNavigate={handleNavigate}
        onToggleLanguage={() => setLang((prev) => (prev === 'en' ? 'ar' : 'en'))}
        onToggleCurrency={() => setCurrency((prev) => (prev === 'USD' ? 'EGP' : 'USD'))}
        onOpenLogin={() => setLoginOpen(true)}
      />

      <main className="flex-1">
        {activePage === 'home' && (
          <>
            <HeroBookingSection
              lang={lang}
              booking={booking}
              onBookingChange={setBooking}
              onFindCars={handleFindCars}
              onNavigate={handleNavigate}
            />
            <FleetCatalog
              lang={lang}
              currency={currency}
              mode="preview"
              onViewDetails={(car) => setDetailsCar(car)}
              onBookNow={(car) => handleBookNow(car)}
              onNavigate={handleNavigate}
            />
            <HomeSections
              lang={lang}
              onNavigate={handleNavigate}
              onSelectArticle={(article) => setSelectedArticle(article)}
            />
          </>
        )}

        {activePage === 'fleet' && (
          <FleetCatalog
            lang={lang}
            currency={currency}
            mode="full"
            onViewDetails={(car) => setDetailsCar(car)}
            onBookNow={(car) => handleBookNow(car)}
            onNavigate={handleNavigate}
          />
        )}

        {activePage === 'contact' && <ContactPage lang={lang} />}
        {activePage === 'about' && <AboutPage lang={lang} />}
        {activePage === 'wedding' && (
          <WeddingCarsPage
            lang={lang}
            currency={currency}
            onViewDetails={(car) => setDetailsCar(car)}
            onBookNow={(car) => handleBookNow(car, 'chauffeur')}
          />
        )}
        {activePage === 'blogs' && (
          <BlogsPage
            lang={lang}
            selectedArticle={selectedArticle}
            onSelectArticle={setSelectedArticle}
          />
        )}
        {activePage === 'airport' && (
          <AirportRentalPage
            lang={lang}
            currency={currency}
            onViewDetails={(car) => setDetailsCar(car)}
            onBookNow={(car) => handleBookNow(car)}
          />
        )}
      </main>

      <Footer
        lang={lang}
        onNavigate={handleNavigate}
        onOpenLegal={(type) => setLegalModal(type)}
      />

      <FloatingContactButtons lang={lang} />

      <CarDetailsModal
        car={detailsCar}
        lang={lang}
        currency={currency}
        booking={booking}
        onClose={() => setDetailsCar(null)}
        onBookCar={(car, mode) => handleBookNow(car, mode)}
      />

      <BookingCheckoutModal
        car={checkoutCar}
        initialMode={checkoutMode}
        lang={lang}
        currency={currency}
        booking={booking}
        onClose={() => setCheckoutCar(null)}
        onConfirmReservation={handleConfirmReservation}
      />

      <LoginModal
        open={loginOpen}
        lang={lang}
        currency={currency}
        userEmail={userEmail}
        reservations={reservations}
        onClose={() => setLoginOpen(false)}
        onLogin={(email) => setUserEmail(email)}
        onLogout={() => setUserEmail(null)}
      />

      <LegalModal
        type={legalModal}
        lang={lang}
        onClose={() => setLegalModal(null)}
      />
    </div>
  );
}
