import type { NavItem, SocialLink } from "@/types";

/**
 * Single source of truth for Name / Address / Phone (NAP).
 * Keep this identical to the Google Business Profile and all directories
 * for local-SEO consistency.
 */
export const SITE = {
  name: "Casula Central Fresh Fruit & Veg",
  shortName: "Casula Central Fresh",
  tagline: "Your family greengrocer in Casula",
  established: 2009,
  url: "https://www.casulacentralfresh.com.au",

  phoneDisplay: "(02) 9822 0000",
  phoneTel: "+61298220000",
  email: "hello@casulacentralfresh.com.au",

  address: {
    street: "Shop 1, 1 Ingham Drive",
    locality: "Casula",
    region: "NSW",
    postalCode: "2170",
    country: "AU",
  },
  get addressFull(): string {
    const a = this.address;
    return `${a.street}, ${a.locality} ${a.region} ${a.postalCode}`;
  },

  geo: { lat: -33.9494, lng: 150.9047 },

  mapsSearchUrl:
    "https://www.google.com/maps?q=Casula+Central+Fresh+Fruit+and+Veg",
  directionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=Casula+Central+Fresh+Fruit+and+Veg",
  mapEmbedUrl: "https://www.google.com/maps?q=Casula+NSW+2170&output=embed",

  areaServed: [
    "Casula",
    "Liverpool",
    "Prestons",
    "Lurnea",
    "Moorebank",
    "Hammondville",
  ],
} as const;

export const NAV: NavItem[] = [
  { href: "/about", label: "About" },
  { href: "/products", label: "Products" },
  { href: "/specials", label: "Weekly Specials" },
  { href: "/gallery", label: "Gallery" },
  { href: "/reviews", label: "Reviews" },
  { href: "/visit", label: "Visit Us" },
  { href: "/contact", label: "Contact" },
];

export const SOCIALS: SocialLink[] = [
  {
    label: "Casula Central Fresh on Facebook",
    href: "https://www.facebook.com/casulacentralfresh",
    network: "facebook",
  },
  {
    label: "Casula Central Fresh on Instagram",
    href: "https://www.instagram.com/casulacentralfresh",
    network: "instagram",
  },
];
