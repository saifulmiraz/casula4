import Image from "next/image";
import Reveal from "@/components/ui/Reveal";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Badge from "@/components/ui/Badge";
import ProduceSearch from "@/components/sections/ProduceSearch";
import { SHOWCASE } from "@/lib/content";

export default function FreshShowcase() {
  return (
    <section className="section bg-cream-2">
      <Container>
        <SectionHeading
          center
          eyebrow="What's fresh"
          title="In store & looking good right now"
          intro="Updated each week by the shop. Looking for something specific? Search below."
        />
        <div className="mt-10">
          <ProduceSearch />
        </div>
        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
          {SHOWCASE.map((item, i) => (
            <Reveal key={item.name} delay={(i % 4) * 0.07}>
              <article className="card card-hover h-full overflow-hidden">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-cream-2">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    width={400}
                    height={300}
                    className="h-full w-full object-cover transition-transform duration-700 ease-smooth hover:scale-105"
                  />
                </div>
                <div className="p-4">
                  <Badge color={item.color} className="mb-2">{item.tag}</Badge>
                  <h3 className="font-display text-lg font-bold">{item.name}</h3>
                  <p className="text-sm text-ink-soft">{item.blurb}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
