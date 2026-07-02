import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import PageHeader from "@/components/sections/PageHeader";
import ProduceSearch from "@/components/sections/ProduceSearch";
import ProductExplorer from "@/components/sections/ProductExplorer";
import VisitCta from "@/components/home/VisitCta";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Browse what we stock — seasonal fruit, everyday vegetables, herbs, pantry staples, deli, nuts and specialty lines. Search for any item.",
  alternates: { canonical: "/products" },
};

export default function ProductsPage() {
  return (
    <>
      <PageHeader
        eyebrow="What we stock"
        title="Fresh produce & everyday groceries"
        intro="From dawn-picked fruit and veg to the pantry staples that skip the supermarket. Filter by aisle, or search for anything."
      />
      <section className="section">
        <Container>
          <div className="mb-12">
            <ProduceSearch />
          </div>
          <ProductExplorer />
        </Container>
      </section>
      <VisitCta />
    </>
  );
}
