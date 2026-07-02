import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import ReviewsGrid from "@/components/sections/ReviewsGrid";

export default function ReviewsPreview() {
  return (
    <section className="section">
      <Container>
        <SectionHeading center eyebrow="From the neighbourhood" title="Loved by locals" />
        <div className="mt-12">
          <ReviewsGrid limit={3} />
        </div>
      </Container>
    </section>
  );
}
