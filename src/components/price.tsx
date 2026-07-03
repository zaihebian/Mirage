"use client";

import { formatPrice } from "@/lib/currency";
import { useCurrency } from "@/lib/use-currency";

export function Price({ usd, className = "" }: { usd: number; className?: string }) {
  const currency = useCurrency();
  return <span className={`price ${className}`}>{formatPrice(usd, currency)}</span>;
}
