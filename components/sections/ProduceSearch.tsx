"use client";

import { useId, useMemo, useState } from "react";
import { Search } from "lucide-react";
import { searchStock } from "@/lib/stock";

export default function ProduceSearch() {
  const [query, setQuery] = useState("");
  const inputId = useId();
  const result = useMemo(() => searchStock(query), [query]);
  const trimmed = query.trim();

  return (
    <div role="search" className="mx-auto max-w-xl">
      <label htmlFor={inputId} className="sr-only">
        Search what we stock — for example, cilantro
      </label>
      <div className="relative">
        <Search className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-ink-soft" />
        <input
          id={inputId}
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          autoComplete="off"
          placeholder="Do you sell cilantro? Try “coriander”, “okra”, “mango”…"
          className="w-full rounded-full border-2 border-line bg-white py-4 pl-14 pr-5 text-lg text-ink shadow-soft focus:border-forest focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-forest/15"
        />
      </div>
      <div className="mt-4 flex min-h-[24px] flex-wrap justify-center gap-2.5" aria-live="polite">
        {trimmed && result.matches.length > 0 && (
          <>
            <p className="w-full text-center text-[0.95rem] text-ink-soft">
              Yes — we stock {result.matches.length} match
              {result.matches.length > 1 ? "es" : ""}:
            </p>
            {result.matches.slice(0, 14).map((m) => (
              <span key={m} className="rounded-full bg-lime/20 px-3.5 py-2 text-[0.92rem] font-semibold text-forest">
                {m}
              </span>
            ))}
          </>
        )}
        {trimmed && result.matches.length === 0 && (
          <p className="text-center text-[0.95rem] text-ink-soft">
            We don&apos;t list “{trimmed}” online — but give us a call, we often
            have more in store than we can fit here.
          </p>
        )}
      </div>
    </div>
  );
}
