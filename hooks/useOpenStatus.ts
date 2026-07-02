"use client";

import { useEffect, useState } from "react";
import { getOpenStatus } from "@/lib/hours";
import type { OpenStatus } from "@/types";

/**
 * Returns the live open/closed status, computed on the client to reflect the
 * visitor's local time. Returns null until mounted to avoid a hydration
 * mismatch with the static HTML.
 */
export function useOpenStatus(): OpenStatus | null {
  const [status, setStatus] = useState<OpenStatus | null>(null);

  useEffect(() => {
    const update = () => setStatus(getOpenStatus(new Date()));
    update();
    const id = window.setInterval(update, 60_000);
    return () => window.clearInterval(id);
  }, []);

  return status;
}
