import { SITE } from "@/lib/site";
import { cn } from "@/lib/utils";

export default function BrandMark({
  light = false,
  className,
}: {
  light?: boolean;
  className?: string;
}) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <svg viewBox="0 0 44 44" className="h-9 w-9 flex-none" aria-hidden focusable={false}>
        <circle cx="22" cy="22" r="22" fill="#14532D" />
        <path d="M13 29c0-9 7-15 18-16-1 11-8 16-18 16z" fill="#9CCB3B" />
        <path d="M13 29c4-7 10-10 15-11" stroke="#0e3d21" strokeWidth="1.7" fill="none" strokeLinecap="round" />
        <circle cx="30" cy="15" r="2.4" fill="#E4A93C" />
      </svg>
      <span
        className={cn(
          "font-display text-[1.18rem] font-bold leading-none tracking-tight",
          light ? "text-cream" : "text-ink",
        )}
      >
        Casula Central
        <span className="mt-1 block font-sans text-[0.6rem] font-bold uppercase tracking-[0.22em] text-moss">
          Fresh Fruit &amp; Veg
        </span>
      </span>
      <span className="sr-only">{SITE.name}</span>
    </span>
  );
}
