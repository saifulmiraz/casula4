import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import GalleryGrid from "@/components/sections/GalleryGrid";

export default function GalleryPreview() {
  return (
    <section className="section bg-cream-2">
      <Container>
        <SectionHeading center eyebrow="Inside the shop" title="A market you'll want to wander" />
        <div className="mt-12">
          <GalleryGrid limit={5} />
        </div>
        <div className="mt-10 text-center">
          <Link href="/gallery" className="btn btn-outline">
            See the gallery <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
