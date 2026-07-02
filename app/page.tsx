import Hero from "@/components/home/Hero";
import ValueProps from "@/components/home/ValueProps";
import FreshShowcase from "@/components/home/FreshShowcase";
import CategoriesPreview from "@/components/home/CategoriesPreview";
import SpecialsPreview from "@/components/home/SpecialsPreview";
import GalleryPreview from "@/components/home/GalleryPreview";
import ReviewsPreview from "@/components/home/ReviewsPreview";
import VisitCta from "@/components/home/VisitCta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ValueProps />
      <FreshShowcase />
      <CategoriesPreview />
      <SpecialsPreview />
      <GalleryPreview />
      <ReviewsPreview />
      <VisitCta />
    </>
  );
}
