import type { Metadata } from "next";
import Image from "next/image";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import PageHeader from "@/components/sections/PageHeader";
import ValueProps from "@/components/home/ValueProps";
import VisitCta from "@/components/home/VisitCta";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "A family-run greengrocer in Casula since 2009. Hand-picked at the Sydney Markets every morning — meet the shop behind the produce.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our story"
        title="A proper local greengrocer — not a supermarket aisle"
        intro={`Casula Central Fresh has been the corner the neighbourhood trusts since ${SITE.established}.`}
      />
      <section className="section">
        <Container>
          <div className="grid items-center gap-10 md:grid-cols-2">
            <Reveal>
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl2 shadow-lift ring-1 ring-line">
                <Image src="/images/gallery-store.jpg" alt="The Casula Central Fresh shopfront" fill sizes="(max-width:768px) 100vw, 50vw" className="object-cover" />
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="space-y-4 text-lg text-ink-soft">
                <p>
                  We&apos;re a family that knows our growers, knows our regulars by name, and
                  knows that a tomato should taste like a tomato.
                </p>
                <p>
                  Every morning before the doors open, we&apos;re down at the Sydney Markets
                  choosing by hand. If it isn&apos;t good enough for our own table, it doesn&apos;t
                  go on the shelf. That&apos;s the whole idea.
                </p>
                <p>
                  Fifteen years on, that hasn&apos;t changed. Come in, ask what&apos;s good today,
                  and we&apos;ll tell you straight.
                </p>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>
      <ValueProps />
      <VisitCta />
    </>
  );
}
