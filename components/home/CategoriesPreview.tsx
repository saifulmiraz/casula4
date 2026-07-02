import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { PRODUCT_CATEGORIES } from "@/lib/content";

export default function CategoriesPreview() {
  return (
    <section className="section">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Browse the shop"
            title="Everything for the weekly shop"
            intro="More than produce — the staples that let you skip the supermarket queue."
          />
          <Reveal>
            <Link href="/products" className="btn btn-outline">
              See all products <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PRODUCT_CATEGORIES.map((c, i) => (
            <Reveal key={c.slug} delay={(i % 4) * 0.06}>
              <Link
                href="/products"
                className="card card-hover group flex h-full flex-col p-6 no-underline"
              >
                <span className="mb-4 h-10 w-10 rounded-full" style={{ background: c.color }} />
                <h3 className="font-display text-lg font-bold text-ink">{c.label}</h3>
                <p className="mt-1 flex-1 text-sm text-ink-soft">{c.blurb}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-forest">
                  Browse
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
