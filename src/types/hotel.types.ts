export type IconName =
  | 'wifi'
  | 'car'
  | 'flame'
  | 'coffee'
  | 'clock'
  | 'wind'
  | 'plane'
  | 'utensils'
  | 'bell'
  | 'shirt'
  | 'zap'
  | 'shield'
  | 'sun'
  | 'compass'
  | 'banknote'
  | 'briefcase'
  | 'tv'
  | 'lock'
  | 'snowflake'
  | 'cup'
  | 'map-pin'
  | 'sparkles'
  | 'users'
  | 'bed'
  | 'maximize'
  | 'mountain';

export interface HeroSlide {
  id: string;
  image: string;
  alt: string;
  caption: string;
  gradientTone: 'golden' | 'emerald' | 'mist' | 'amber' | 'twilight' | 'terracotta';
}

export interface QuickInfoItem {
  id: string;
  icon: IconName;
  label: string;
  value: string;
  numericValue?: number;
  suffix?: string;
}

export interface StatCounter {
  id: string;
  value: number;
  suffix: string;
  decimals?: number;
  label: string;
}

export interface RoomType {
  id: string;
  slug: string;
  name: string;
  category: 'couple' | 'family' | 'executive';
  tagline: string;
  description: string;
  priceLkr: number;
  sizeSqm: number;
  bedType: string;
  maxGuests: number;
  view: string;
  images: string[];
  badge?: string;
  highlights: string[];
  features: string[];
  inclusions: string[];
}

export type AmenityGroup = 'essentials' | 'comfort' | 'services';

export interface AmenityItem {
  id: string;
  name: string;
  description: string;
  icon: IconName;
  group: AmenityGroup;
}

export interface SignatureDish {
  id: string;
  name: string;
  localName: string;
  description: string;
  priceLkr: number;
  image: string;
  dietary: ('Vegetarian' | 'Vegan' | 'Halal' | 'Jain Option' | 'Gluten-Free')[];
}

export interface MenuCategory {
  id: string;
  title: string;
  timing: string;
  items: {
    name: string;
    description: string;
    priceLkr: number;
    tag?: string;
  }[];
}

export type GalleryCategory = 'all' | 'rooms' | 'dining' | 'views' | 'facilities';

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: Exclude<GalleryCategory, 'all'>;
  aspect: 'portrait' | 'landscape' | 'square';
}

export interface ExperienceItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  duration: string;
  priceFromLkr: number;
  image: string;
  bestTime: string;
}

export interface NearbyAttraction {
  id: string;
  name: string;
  distance: string;
  travelTime: string;
  note: string;
  image: string;
}

export interface OfferPackage {
  id: string;
  title: string;
  badge: string;
  savingsText: string;
  validUntil: string;
  description: string;
  inclusions: string[];
  priceFromLkr: number;
  ctaText: string;
}

export interface TestimonialItem {
  id: string;
  guestName: string;
  country: string;
  flag: string;
  rating: number;
  source: 'Google' | 'Booking.com' | 'TripAdvisor';
  stayType: string;
  date: string;
  quote: string;
}

export interface TrustBadge {
  id: string;
  title: string;
  subtitle: string;
}

export interface TransferRate {
  route: string;
  duration: string;
  carLkr: number;
  vanLkr: number;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface EmergencyContact {
  label: string;
  number: string;
  note: string;
}

export interface HotelConfig {
  demoMode: {
    enabled: boolean;
    studioName: string;
    studioUrl: string;
    ribbonMessage: string;
  };
  identity: {
    name: string;
    shortName: string;
    stars: number;
    categoryLabel: string;
    city: string;
    country: string;
    tagline: string;
    foundedYear: number;
    priceRangeLkr: string;
  };
  contact: {
    phoneDisplay: string;
    phoneHref: string;
    whatsappNumber: string; // digits only with country code, e.g. 94771234567
    email: string;
    frontDeskHours: string;
    addressLines: string[];
    fullAddress: string;
    tukTukLandmark: string;
    coordinates: {
      lat: number;
      lng: number;
    };
    mapEmbedUrl: string;
    googleMapsDirectionsUrl: string;
  };
  social: {
    facebook: string;
    instagram: string;
    tripadvisor: string;
    booking: string;
  };
  seo: {
    siteUrl: string;
    title: string;
    description: string;
    ogImage: string;
    ratingValue: number;
    reviewCount: number;
  };
  hero: {
    eyebrow: string;
    slides: HeroSlide[];
    badges: { icon: IconName; label: string }[];
  };
  quickInfo: QuickInfoItem[];
  about: {
    eyebrow: string;
    headline: string;
    scrubParagraph: string;
    storyParagraphs: string[];
    familyQuote: string;
    familyAttribution: string;
    images: {
      primary: string;
      primaryAlt: string;
      secondary: string;
      secondaryAlt: string;
    };
    stats: StatCounter[];
  };
  rooms: RoomType[];
  amenities: AmenityItem[];
  dining: {
    eyebrow: string;
    headline: string;
    description: string;
    breakfastHours: string;
    restaurantHours: string;
    roomServiceHours: string;
    dietaryOptions: string[];
    heroImage: string;
    breakfastImage: string;
    signatureDishes: SignatureDish[];
    sampleMenu: MenuCategory[];
  };
  gallery: GalleryItem[];
  experiences: ExperienceItem[];
  nearbyAttractions: NearbyAttraction[];
  offers: {
    directBannerTitle: string;
    directBannerSubtitle: string;
    seasonalNote: string;
    packages: OfferPackage[];
  };
  testimonials: {
    overallRating: number;
    totalReviews: number;
    items: TestimonialItem[];
  };
  trustBadges: TrustBadge[];
  guestInfo: {
    checkInOut: {
      checkIn: string;
      checkOut: string;
      earlyCheckIn: string;
      lateCheckOut: string;
      idRequirement: string;
    };
    policies: {
      cancellation: string;
      childrenAndBeds: string;
      pets: string;
      smoking: string;
      payments: string;
      taxesAndService: string;
    };
    accessibility: {
      parking: string;
      lift: string;
      groundFloor: string;
      wheelchair: string;
    };
    gettingHere: {
      fromAirport: string;
      fromRailway: string;
      fromBusStand: string;
      localTransportTips: string;
      transferRates: TransferRate[];
    };
    travelTips: {
      bestTime: string;
      localCustoms: string;
      simAndCurrency: string;
      weatherAndPacking: string;
    };
    faqs: FaqItem[];
    emergencyContacts: EmergencyContact[];
  };
  footer: {
    creditStudioName: string;
    creditStudioUrl: string;
    copyrightOwner: string;
  };
}
