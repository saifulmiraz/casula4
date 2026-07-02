import Link from "next/link";
import { MapPin, Phone } from "lucide-react";
import BrandMark from "@/components/layout/BrandMark";
import Navbar from "@/components/layout/Navbar";
import OpenNowPill from "@/components/layout/OpenNowPill";
import { SITE } from "@/lib/site";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-cream/85 backdrop-blur-md">
      <div className="container-x relative flex items-center justify-between gap-3 py-3">
        <Link href="/" aria-label={`${SITE.name} — home`} className="no-underline">
          <BrandMark />
        </Link>

        <Navbar />

        <div className="flex items-center gap-2">
          <OpenNowPill />
          <a
            className="btn btn-outline hidden px-4 py-2 text-sm sm:inline-flex"
            href={SITE.mapsSearchUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MapPin className="h-4 w-4" />
            Directions
          </a>
          <a className="btn btn-primary px-4 py-2 text-sm" href={`tel:${SITE.phoneTel}`}>
            <Phone className="h-4 w-4" />
            Call
          </a>
        </div>
      </div>
    </header>
  );
}
