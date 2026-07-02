import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import PageHeader from "@/components/sections/PageHeader";
import GalleryGrid from "@/components/sections/GalleryGrid";
import VisitCta from "@/components/home/VisitCta";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "A look inside Casula Central Fresh — colourful produce displays, fresh herbs, citrus crates and our Casula shopfront.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <>
      <PageHeader
        eyebrow="Inside the shop"
        title="A market you'll want to wander"
        intro="Colour, abundance and the good stuff, front and centre."
      />
      <section className="section">
        <Container>
          <GalleryGrid />
        </Container>
      </section>
      <VisitCta />
    </>
  );
}
