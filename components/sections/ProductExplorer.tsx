"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { PRODUCTS, PRODUCT_CATEGORIES } from "@/lib/content";
import { cn } from "@/lib/utils";

export default function ProductExplorer() {
  const [active, setActive] = useState<string>("all");
  const reduce = useReducedMotion();

  const filtered =
    active === "all" ? PRODUCTS : PRODUCTS.filter((p) => p.category === active);

  return (
    <div>
      <div className="mb-10 flex flex-wrap justify-center gap-2.5">
        <button
          type="button"
          onClick={() => setActive("all")}
          aria-pressed={active === "all"}
          className={cn(
            "rounded-full border-2 px-4 py-2 text-sm font-bold transition-colors",
            active === "all"
              ? "border-forest bg-forest text-cream"
              : "border-line bg-white text-ink hover:border-forest/40",
          )}
        >
          Everything
        </button>
        {PRODUCT_CATEGORIES.map((c) => (
          <button
            key={c.slug}
            type="button"
            onClick={() => setActive(c.slug)}
            aria-pressed={active === c.slug}
            className={cn(
              "inline-flex items-center gap-2 rounded-full border-2 px-4 py-2 text-sm font-bold transition-colors",
              active === c.slug
                ? "border-forest bg-forest text-cream"
                : "border-line bg-white text-ink hover:border-forest/40",
            )}
          >
            <span className="h-2.5 w-2.5 rounded-full" style={{ background: c.color }} />
            {c.label}
          </button>
        ))}
      </div>

      <motion.ul layout className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        <AnimatePresence mode="popLayout">
          {filtered.map((p) => (
            <motion.li
              key={p.name}
              layout
              initial={reduce ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduce ? undefined : { opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="card card-hover overflow-hidden"
            >
              <div className="h-1.5 w-full" style={{ background: p.color }} />
              <div className="p-4">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-display text-lg font-bold leading-tight">{p.name}</h3>
                  {p.fresh && (
                    <span className="mt-0.5 rounded-full bg-lime/20 px-2 py-0.5 text-[0.62rem] font-extrabold uppercase tracking-wide text-forest">
                      Fresh
                    </span>
                  )}
                </div>
                <p className="mt-1 text-sm text-ink-soft">{p.blurb}</p>
              </div>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </div>
  );
}
