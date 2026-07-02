import { Sunrise, Leaf, Heart, Sprout } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { VALUES } from "@/lib/content";

const ICONS = { sunrise: Sunrise, leaf: Leaf, heart: Heart, sprout: Sprout } as const;

export default function ValueProps() {
  return (
    <section className="section">
      <Container>
        <SectionHeading
          center
          eyebrow="Why locals make the trip"
          title="Fresher, friendlier, and just down the road"
          intro="Not a supermarket aisle — a proper family greengrocer, run the way it should be."
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((v, i) => {
            const Icon = ICONS[v.icon as keyof typeof ICONS] ?? Leaf;
            return (
              <Reveal key={v.title} delay={i * 0.08}>
                <div className="card card-hover h-full p-6">
                  <span className="mb-4 grid h-12 w-12 place-items-center rounded-2xl bg-forest/10">
                    <Icon className="h-6 w-6 text-forest" />
                  </span>
                  <h3 className="mb-2 font-display text-xl font-bold">{v.title}</h3>
                  <p className="text-[0.95rem] text-ink-soft">{v.body}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
