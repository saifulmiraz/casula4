import { Star } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { TESTIMONIALS } from "@/lib/content";

export default function ReviewsGrid({ limit }: { limit?: number }) {
  const items = limit ? TESTIMONIALS.slice(0, limit) : TESTIMONIALS;
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((t, i) => (
        <Reveal key={t.name} delay={(i % 3) * 0.08}>
          <figure className="card card-hover flex h-full flex-col p-6">
            <div className="mb-3 flex gap-0.5" aria-label="5 out of 5 stars">
              {Array.from({ length: 5 }).map((_, s) => (
                <Star key={s} className="h-4 w-4 fill-honey text-honey" />
              ))}
            </div>
            <blockquote className="flex-1 font-display text-lg font-medium leading-snug text-ink">
              “{t.quote}”
            </blockquote>
            <figcaption className="mt-4 text-[0.92rem] font-bold text-ink">
              {t.name}
              <span className="block font-sans font-medium text-[0.85rem] text-ink-soft">{t.suburb}</span>
            </figcaption>
          </figure>
        </Reveal>
      ))}
    </div>
  );
}
