import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import SpecialsBoard from "@/components/sections/SpecialsBoard";

export default function SpecialsPreview() {
  return (
    <section className="section texture-forest bg-forest">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            light
            eyebrow="This week's board"
            title="Weekly specials"
            intro="Seasonal savings, passed straight to you. Fresh prices posted every week."
          />
          <Link href="/specials" className="btn btn-ghost-light">
            See the full board <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-12">
          <SpecialsBoard limit={4} />
        </div>
      </Container>
    </section>
  );
}
