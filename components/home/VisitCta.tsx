import { MapPin, Phone } from "lucide-react";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import { SITE } from "@/lib/site";
import { HOURS_SUMMARY } from "@/lib/hours";

export default function VisitCta() {
  return (
    <section className="section">
      <Container>
        <Reveal>
          <div className="texture-forest relative overflow-hidden rounded-xl2 bg-forest px-6 py-14 text-center shadow-glow sm:px-12">
            <p className="eyebrow mx-auto mb-4 justify-center text-lime">Come say hi</p>
            <h2 className="display-lg mx-auto max-w-3xl font-bold text-cream balance">
              Fresh is always better in person.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-cream/80">
              {SITE.addressFull} · {HOURS_SUMMARY}
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a className="btn btn-honey" href={SITE.directionsUrl} target="_blank" rel="noopener noreferrer">
                <MapPin className="h-[18px] w-[18px]" /> Get directions
              </a>
              <a className="btn btn-ghost-light" href={`tel:${SITE.phoneTel}`}>
                <Phone className="h-[18px] w-[18px]" /> Call {SITE.phoneDisplay}
              </a>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
