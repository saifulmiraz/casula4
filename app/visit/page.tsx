import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import PageHeader from "@/components/sections/PageHeader";
import StoreInfo from "@/components/sections/StoreInfo";
import FAQ from "@/components/sections/FAQ";

export const metadata: Metadata = {
  title: "Visit Us",
  description:
    "Find Casula Central Fresh — address, opening hours, phone and map. Free parking out front, 2 minutes from Casula station, open 7 days.",
  alternates: { canonical: "/visit" },
};

export default function VisitPage() {
  return (
    <>
      <PageHeader
        eyebrow="Plan your visit"
        title="Come and see us"
        intro="Free parking at the door, 2 minutes from Casula station, open 7 days a week."
      />
      <section className="section">
        <Container>
          <StoreInfo />
        </Container>
      </section>
      <section className="section bg-cream-2">
        <Container>
          <SectionHeading center eyebrow="Good to know" title="Frequently asked" />
          <div className="mt-12">
            <FAQ />
          </div>
        </Container>
      </section>
    </>
  );
}
