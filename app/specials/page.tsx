import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import PageHeader from "@/components/sections/PageHeader";
import SpecialsBoard from "@/components/sections/SpecialsBoard";
import VisitCta from "@/components/home/VisitCta";
import specialsData from "@/data/specials.json";
import type { SpecialsBoard as Board } from "@/types";

const board = specialsData as Board;

export const metadata: Metadata = {
  title: "Weekly Specials",
  description:
    "This week's specials at Casula Central Fresh — seasonal savings on fruit, veg and staples, updated weekly. While stocks last.",
  alternates: { canonical: "/specials" },
};

export default function SpecialsPage() {
  return (
    <>
      <PageHeader
        eyebrow="This week's board"
        title="Weekly specials"
        intro={board.weekLabel}
      />
      <section className="section texture-forest bg-forest">
        <Container>
          <SectionHeading light center eyebrow="Fresh prices" title="Great value, in season" />
          <div className="mt-12">
            <SpecialsBoard />
          </div>
          <p className="mx-auto mt-10 max-w-xl text-center text-cream/70">
            Prices refresh every week. Pop in early — the best specials move fast.
          </p>
        </Container>
      </section>
      <VisitCta />
    </>
  );
}
