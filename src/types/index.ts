export type LocalizedText = {
  tr: string;
  ar: string;
};

export type PropertyType =
  | "apartment"
  | "villa"
  | "residence"
  | "office"
  | "shop";

export type PropertyStatus = "new" | "resale";

export type Property = {
  id: string;
  slug: string;
  title: LocalizedText;
  description: LocalizedText;
  type: PropertyType;
  status: PropertyStatus;
  price: number;
  city: LocalizedText;
  district: LocalizedText;
  rooms: number;
  bathrooms: number;
  area: number;
  floor?: number;
  yearBuilt?: number;
  featured: boolean;
  images: string[];
  amenities: LocalizedText[];
  lat: number;
  lng: number;
  createdAt: string;
};

export type ZoningType =
  | "residential"
  | "commercial"
  | "agricultural"
  | "mixed"
  | "tourism";

export type LandListing = {
  id: string;
  slug: string;
  title: LocalizedText;
  description: LocalizedText;
  zoning: ZoningType;
  price: number;
  pricePerM2: number;
  city: LocalizedText;
  district: LocalizedText;
  area: number;
  featured: boolean;
  images: string[];
  lat: number;
  lng: number;
  createdAt: string;
};

export type TeamMember = {
  id: string;
  name: string;
  role: LocalizedText;
  image: string;
};

export type Testimonial = {
  id: string;
  name: string;
  location: LocalizedText;
  quote: LocalizedText;
  rating: number;
  image: string;
};

export type BlogCategory = "news" | "investment" | "market" | "guide";

export type BlogPost = {
  id: string;
  slug: string;
  title: LocalizedText;
  excerpt: LocalizedText;
  content: LocalizedText[];
  category: BlogCategory;
  image: string;
  author: string;
  readMinutes: number;
  publishedAt: string;
};
