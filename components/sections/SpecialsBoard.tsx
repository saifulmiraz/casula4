import Reveal from "@/components/ui/Reveal";
import specialsData from "@/data/specials.json";
import type { SpecialsBoard as Board } from "@/types";

const board = specialsData as Board;

export default function SpecialsBoard({ limit }: { limit?: number }) {
  const items = limit ? board.items.slice(0, limit) : board.items;
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
      {items.map((item, i) => (
        <Reveal key={item.name} delay={i * 0.05}>
          <div className="rounded-card border border-cream/15 bg-cream/[0.06] p-5 backdrop-blur-sm transition-colors hover:bg-cream/10">
            <div className="font-display text-3xl font-bold leading-none text-lime">
              {item.price}
              {item.unit && <span className="text-sm font-semibold text-cream/70"> {item.unit}</span>}
            </div>
            <h3 className="mb-1 mt-3 font-display text-lg font-bold text-cream">{item.name}</h3>
            {item.was && <p className="text-[0.9rem] text-cream/55 line-through">{item.was}</p>}
          </div>
        </Reveal>
      ))}
    </div>
  );
}
