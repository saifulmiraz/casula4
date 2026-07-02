import type { Metadata, Viewport } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { SITE } from "@/lib/site";
import { getOpeningHoursSpecification } from "@/lib/hours";
import "./globals.css";

const description =
  "Premium family greengrocer in Casula, South-West Sydney. Hand-picked fruit, vegetables, herbs and pantry staples — fresh daily, open 7 days. Get directions or call ahead.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} | Fresh Fruit, Veg & Grocery in Casula, NSW`,
    template: `%s | ${SITE.name}`,
  },
  description,
  applicationName: SITE.name,
  keywords: [
    "greengrocer Casula",
    "fruit and veg Casula",
    "fresh produce South-West Sydney",
    "grocery store Casula NSW",
    "fruit shop Liverpool NSW",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: SITE.name,
    title: SITE.name,
    description: "Premium family greengrocer in Casula, NSW. Fresh daily, open 7 days. Worth the trip.",
    url: SITE.url,
    locale: "en_AU",
    images: [{ url: "/images/og-storefront.jpg", width: 1200, height: 630, alt: `${SITE.name} storefront` }],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.name,
    description: "Premium family greengrocer in Casula, NSW. Fresh daily, open 7 days.",
    images: ["/images/og-storefront.jpg"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#14532D",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "GroceryStore",
  "@id": `${SITE.url}/#store`,
  name: SITE.name,
  image: `${SITE.url}/images/og-storefront.jpg`,
  url: SITE.url,
  telephone: SITE.phoneTel,
  email: SITE.email,
  priceRange: "$",
  currenciesAccepted: "AUD",
  paymentAccepted: "Cash, EFTPOS, Credit Card",
  address: {
    "@type": "PostalAddress",
    streetAddress: SITE.address.street,
    addressLocality: SITE.address.locality,
    addressRegion: SITE.address.region,
    postalCode: SITE.address.postalCode,
    addressCountry: SITE.address.country,
  },
  geo: { "@type": "GeoCoordinates", latitude: SITE.geo.lat, longitude: SITE.geo.lng },
  hasMap: SITE.mapsSearchUrl,
  openingHoursSpecification: getOpeningHoursSpecification(),
  areaServed: SITE.areaServed,
  sameAs: [
    "https://www.facebook.com/casulacentralfresh",
    "https://www.instagram.com/casulacentralfresh",
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-AU">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,600;12..96,700;12..96,800&family=Inter:wght@400;500;600;700&display=swap"
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-0 focus:top-0 focus:z-[1000] focus:rounded-br-lg focus:bg-forest focus:px-5 focus:py-3 focus:text-cream"
        >
          Skip to main content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
