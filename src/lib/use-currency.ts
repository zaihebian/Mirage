"use client";

import { useEffect, useState } from "react";
import { useStore } from "@/lib/store";
import type { Currency } from "@/lib/currency";

/**
 * Returns the user's persisted currency, but only after hydration.
 * Server markup always renders USD, so this avoids hydration mismatches.
 */
export function useCurrency(): Currency {
  const currency = useStore((s) => s.currency);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted ? currency : "USD";
}
