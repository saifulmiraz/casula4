import { cn } from "@/lib/utils";
import Reveal from "@/components/ui/Reveal";

interface Props {
  eyebrow?: string;
  title: string;
  intro?: string;
  center?: boolean;
  light?: boolean;
  className?: string;
}

export default function SectionHeading({
  eyebrow,
  title,
  intro,
  center = false,
  light = false,
  className,
}: Props) {
  return (
    <Reveal className={cn("max-w-2xl", center && "mx-auto text-center", className)}>
      {eyebrow && (
        <p className={cn("eyebrow mb-4", center && "justify-center", light && "text-lime")}>
          {eyebrow}
        </p>
      )}
      <h2 className={cn("display-lg font-bold balance", light ? "text-cream" : "text-ink")}>
        {title}
      </h2>
      {intro && (
        <p className={cn("mt-4 text-lg", light ? "text-cream/80" : "text-ink-soft")}>{intro}</p>
      )}
    </Reveal>
  );
}
