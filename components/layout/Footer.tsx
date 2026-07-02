import Link from "next/link";
import { Facebook, Instagram, MapPin, Phone, Mail } from "lucide-react";
import BrandMark from "@/components/layout/BrandMark";
import { SITE, SOCIALS, NAV } from "@/lib/site";
import { HOURS_SUMMARY } from "@/lib/hours";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="texture-forest bg-forest pb-8 pt-16 text-cream/80">
      <div className="container-x">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <Link href="/" className="no-underline">
              <BrandMark light />
            </Link>
            <p className="mt-4 max-w-[36ch] text-cream/75">
              Your family greengrocer in Casula. Hand-picked daily, open 7 days,
              always worth the trip.
            </p>
            <div className="mt-5 flex gap-3">
              {SOCIALS.map((s) => (
                <a
                  key={s.network}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="grid h-11 w-11 place-items-center rounded-full bg-cream/10 text-cream transition-colors hover:bg-honey hover:text-ink"
                >
                  {s.network === "facebook" ? (
                    <Facebook className="h-5 w-5" />
                  ) : (
                    <Instagram className="h-5 w-5" />
                  )}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-4 font-display text-base font-bold text-cream">Visit us</h3>
            <ul className="grid gap-3 text-[0.95rem]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 flex-none text-honey" />
                <a href={SITE.mapsSearchUrl} target="_blank" rel="noopener noreferrer" className="text-cream/80 no-underline hover:text-honey">
                  {SITE.addressFull}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 flex-none text-honey" />
                <a href={`tel:${SITE.phoneTel}`} className="text-cream/80 no-underline hover:text-honey">
                  {SITE.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 flex-none text-honey" />
                <a href={`mailto:${SITE.email}`} className="text-cream/80 no-underline hover:text-honey">
                  {SITE.email}
                </a>
              </li>
              <li className="text-cream/70">{HOURS_SUMMARY}</li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-display text-base font-bold text-cream">Explore</h3>
            <ul className="grid gap-2.5 text-[0.95rem]">
              {NAV.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-cream/80 no-underline hover:text-honey">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap justify-between gap-x-6 gap-y-2 border-t border-cream/15 pt-6 text-sm text-cream/60">
          <span>© {year} {SITE.name}. All rights reserved.</span>
          <span>Crafted by THE ECHOZ LAB</span>
        </div>
      </div>
    </footer>
  );
}
