import { MapPin, Phone, Mail } from "lucide-react";
import HoursTable from "@/components/sections/HoursTable";
import MapEmbed from "@/components/sections/MapEmbed";
import Reveal from "@/components/ui/Reveal";
import { SITE } from "@/lib/site";

export default function StoreInfo() {
  return (
    <div className="grid items-start gap-8 md:grid-cols-2 md:gap-10">
      <Reveal className="card p-6 sm:p-8">
        <h3 className="mb-4 font-display text-2xl font-bold">Opening hours</h3>
        <HoursTable />
        <address className="mt-7 grid gap-3.5 not-italic">
          <p className="flex items-start gap-3">
            <MapPin className="mt-0.5 h-5 w-5 flex-none text-forest" />
            <a href={SITE.mapsSearchUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-ink no-underline hover:text-forest hover:underline">
              {SITE.addressFull}
            </a>
          </p>
          <p className="flex items-center gap-3">
            <Phone className="h-5 w-5 flex-none text-forest" />
            <a href={`tel:${SITE.phoneTel}`} className="font-semibold text-ink no-underline hover:text-forest hover:underline">
              {SITE.phoneDisplay}
            </a>
          </p>
          <p className="flex items-center gap-3">
            <Mail className="h-5 w-5 flex-none text-forest" />
            <a href={`mailto:${SITE.email}`} className="font-semibold text-ink no-underline hover:text-forest hover:underline">
              {SITE.email}
            </a>
          </p>
        </address>
        <div className="mt-6 flex flex-wrap gap-3">
          <a className="btn btn-primary" href={SITE.directionsUrl} target="_blank" rel="noopener noreferrer">
            Get directions
          </a>
          <a className="btn btn-honey" href={`tel:${SITE.phoneTel}`}>Call the shop</a>
        </div>
      </Reveal>

      <Reveal delay={0.1}>
        <MapEmbed />
      </Reveal>
    </div>
  );
}
