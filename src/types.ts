export type Language = 'en' | 'ar';
export type Currency = 'USD' | 'EGP';

export type PageId =
  | 'home'
  | 'fleet'
  | 'contact'
  | 'about'
  | 'wedding'
  | 'blogs'
  | 'airport';

export type CarCategory = 'Economy' | 'Sedan' | 'SUV' | 'Luxury';

export interface CarVehicle {
  id: string;
  brand: string;
  model: string;
  modelAr: string;
  year: number;
  category: CarCategory;
  transmission: 'Automatic' | 'Manual';
  seats: number;
  fuelType: 'Petrol' | 'Hybrid';
  luggage: number;
  dailyPriceUsd: number;
  chauffeurExtraUsd: number;
  image: string;
  isWeddingReady?: boolean;
  isAirportFeatured?: boolean;
  descriptionEn: string;
  descriptionAr: string;
  featuresEn: string[];
  featuresAr: string[];
}

export interface BookingSearchState {
  pickupLocation: string;
  dropoffDifferent: boolean;
  dropoffLocation: string;
  pickupDate: string;
  pickupTime: string;
  dropoffDate: string;
  dropoffTime: string;
  promoCode: string;
}

export interface BlogArticle {
  id: string;
  categoryEn: string;
  categoryAr: string;
  dateEn: string;
  dateAr: string;
  readTimeEn: string;
  readTimeAr: string;
  titleEn: string;
  titleAr: string;
  excerptEn: string;
  excerptAr: string;
  bodyEn: string[];
  bodyAr: string[];
  image: string;
}

export interface ReservationRecord {
  id: string;
  carName: string;
  pickupLocation: string;
  dropoffLocation: string;
  pickupDate: string;
  dropoffDate: string;
  serviceMode: 'self-drive' | 'chauffeur';
  totalUsd: number;
  status: string;
}
