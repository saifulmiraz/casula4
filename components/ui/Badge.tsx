import { cn } from "@/lib/utils";

export default function Badge({
  children,
  color,
  className,
}: {
  children: React.ReactNode;
  color?: string;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[0.72rem] font-extrabold uppercase tracking-wider text-white",
        className,
      )}
      style={color ? { background: color } : undefined}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-white/80" />
      {children}
    </span>
  );
}
