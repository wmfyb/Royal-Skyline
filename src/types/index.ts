export type City = 'Dubai' | 'Miami' | 'Tokio';

export interface ProjectTypology {
  name: string;
  area: string;
  bedrooms: string;
  price: string;
  priceNumeric: number;
  available: number;
}

export interface Project {
  id: string;
  name: string;
  city: City;
  heightMeters: number;
  floors: number;
  status: string;
  shortTagline: string;
  description: string;
  fullOverview: string;
  priceRange: string;
  startingPriceNumeric: number;
  fractionalStartingPrice: string;
  availableUnits: number;
  completionDate: string;
  architect: string;
  certification: string;
  highlights: string[];
  imagePath: string;
  typologies: ProjectTypology[];
  amenities: string[];
}

export interface OfficeLocation {
  city: City;
  name: string;
  address: string;
  phone: string;
  email: string;
  hours: string;
  timezone: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string[];
  readTime: string;
  date: string;
  category: string;
  imagePath: string;
  author: {
    name: string;
    role: string;
  };
}

export type LegalDocType = 'terms' | 'privacy' | 'cookies';

export type PageRoute = 'inici' | 'cataleg' | 'qui-som' | 'blog' | 'contacte' | 'tracking';

export type Locale = 'ca' | 'es' | 'en' | 'ar' | 'ja' | 'fr';

export interface RegionOption {
  locale: Locale;
  code: string;
  regionName: string;
  languageName: string;
  dir: 'ltr' | 'rtl';
}
