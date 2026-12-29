export type PageRoute =
  | 'home'
  | 'services'
  | 'service-detail'
  | 'projects'
  | 'pricing'
  | 'about'
  | 'faq'
  | 'booking';

export type TradeCategory = 'All' | 'Plumbing' | 'Electrical' | 'Carpentry' | 'General';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  category: Exclude<TradeCategory, 'All'>;
  shortDescription: string;
  fullDescription: string;
  startingPrice: string;
  duration: string;
  image?: string;
  imageAlt?: string;
  featured: boolean;
  includes: string[];
  process: { step: string; detail: string }[];
  warrantyNote: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: 'Kitchen & Bath' | 'Plumbing' | 'Electrical' | 'Carpentry';
  neighborhood: string;
  duration: string;
  completedDate: string;
  investment: string;
  summary: string;
  challenge: string;
  solution: string;
  image?: string;
  imageAlt?: string;
  leadTech: string;
  deliverables: string[];
}

export interface PricingTier {
  id: string;
  name: string;
  subtitle: string;
  flatPrice: string;
  flatUnit: string;
  annualPrice: string;
  annualUnit: string;
  recommended?: boolean;
  features: string[];
  ctaLabel: string;
}

export interface FlatRateItem {
  service: string;
  category: string;
  estimate: string;
  typicalTime: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  neighborhood: string;
  serviceUsed: string;
  rating: number;
  quote: string;
  outcome: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  experience: string;
  specialty: string;
  license: string;
  bio: string;
}

export interface FaqItem {
  id: string;
  category: 'Booking' | 'Pricing' | 'Warranty' | 'Emergency';
  question: string;
  answer: string;
}

export interface BookingRecord {
  id: string;
  createdAt: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  service: string;
  plan?: string;
  preferredDate: string;
  timeWindow: string;
  urgency: 'Standard' | 'Priority Same-Day';
  notes: string;
}
