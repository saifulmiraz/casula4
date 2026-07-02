"use client";

import { useOpenStatus } from "@/hooks/useOpenStatus";
import { cn } from "@/lib/utils";

export default function OpenNowPill({ className }: { className?: string }) {
  const status = useOpenStatus();
  if (!status) return <span className={cn("hidden xl:inline-flex", className)} aria-hidden />;

  return (
    <span
      className={cn(
        "hidden items-center gap-2 rounded-full px-3 py-1.5 text-sm font-bold xl:inline-flex",
        status.isOpen ? "bg-lime/25 text-forest" : "bg-produce-tomato/15 text-produce-tomato",
        className,
      )}
    >
      <span
        className={cn(
          "h-2.5 w-2.5 rounded-full",
          status.isOpen ? "bg-lime animate-pulse" : "bg-produce-tomato",
        )}
        aria-hidden
      />
      {status.isOpen ? "Open now" : "Closed now"}
    </span>
  );
}
