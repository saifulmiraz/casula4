import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import PageHeader from "@/components/sections/PageHeader";
import ReviewsGrid from "@/components/sections/ReviewsGrid";
import VisitCta from "@/components/home/VisitCta";

export const metadata: Metadata = {
  title: "Reviews",
  description:
    "What locals across Casula, Liverpool and South-West Sydney say about Casula Central Fresh Fruit & Veg.",
  alternates: { canonical: "/reviews" },
};

export default function ReviewsPage() {
  return (
    <>
      <PageHeader
        eyebrow="From the neighbourhood"
        title="Loved by locals"
        intro="A few words from the families who make us their weekly stop."
      />
      <section className="section">
        <Container>
          <ReviewsGrid />
        </Container>
      </section>
      <VisitCta />
    </>
  );
}
