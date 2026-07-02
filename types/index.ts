export interface NavItem {
  href: string;
  label: string;
}

export interface SocialLink {
  label: string;
  href: string;
  network: "facebook" | "instagram";
}

export interface DayHours {
  /** JS day index: 0 = Sunday … 6 = Saturday */
  day: number;
  label: string;
  /** Display string, e.g. "7:00am – 7:00pm" */
  display: string;
  openMins: number;
  closeMins: number;
}

export interface OpenStatus {
  isOpen: boolean;
  today: number;
}

export interface Special {
  name: string;
  price: string;
  unit?: string;
  was?: string;
}

export interface SpecialsBoard {
  weekLabel: string;
  items: Special[];
}

export interface Category {
  label: string;
  blurb: string;
  color: string;
}

export interface ShowcaseItem {
  name: string;
  blurb: string;
  tag: string;
  color: string;
  image: string;
  alt: string;
}

export interface GalleryImage {
  src: string;
  alt: string;
}

export interface Testimonial {
  quote: string;
  name: string;
  suburb: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface WhyPoint {
  title: string;
  body: string;
  icon: string;
}

export interface SearchResult {
  query: string;
  matches: string[];
}

export interface Product {
  name: string;
  category: string;
  blurb: string;
  origin?: string;
  season?: string;
  color: string;
  fresh?: boolean;
}

export interface ProductCategory {
  slug: string;
  label: string;
  color: string;
  blurb: string;
}

export interface ValueProp {
  title: string;
  body: string;
  icon: string;
}
