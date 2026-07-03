"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { motion, useReducedMotion } from "motion/react";
import { formatPrice, type Currency, CURRENCIES } from "@/lib/currency";

export function SharedReport() {
  const params = useSearchParams();
  const reduce = useReducedMotion();

  const total = Number(params.get("t")) || 0;
  const orderCount = Number(params.get("o")) || 0;
  const name = params.get("n") || "A private client";
  const topName = params.get("p");
  const rawCurrency = params.get("c");
  const currency: Currency = CURRENCIES.some((c) => c.id === rawCurrency)
    ? (rawCurrency as Currency)
    : "USD";

  if (total <= 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 text-center md:px-8">
        <p className="font-serif text-2xl text-bone">This link leads nowhere.</p>
        <p className="mt-3 text-sm text-mist">
          The report it pointed to could not be read.
        </p>
        <Link
          href="/"
          className="mt-8 inline-block bg-bone px-8 py-4 text-sm font-medium text-ink transition-colors hover:bg-platinum active:scale-[0.98]"
        >
          Enter MIRAGE
        </Link>
      </div>
    );
  }

  return (
    <div className="flex min-h-[calc(100dvh-4rem)] flex-col items-center justify-center px-4 py-20 text-center md:px-8">
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-2xl"
      >
        <p className="font-serif text-xl tracking-[0.28em] text-bone">MIRAGE</p>
        <p className="mt-12 text-xs uppercase tracking-[0.2em] text-mist">
          {name} has virtually spent
        </p>
        <p className="price mt-6 text-5xl font-medium tracking-tight text-bone sm:text-7xl">
          {formatPrice(total, currency)}
        </p>
        <div className="mx-auto mt-10 max-w-md border-t border-line pt-8">
          <div className="flex items-baseline justify-between gap-4">
            <span className="text-sm text-mist">Orders placed</span>
            <span className="price text-sm text-bone">{orderCount}</span>
          </div>
          {topName && (
            <div className="mt-3 flex items-baseline justify-between gap-4">
              <span className="text-sm text-mist">Finest acquisition</span>
              <span className="max-w-[60%] text-right text-sm text-bone">
                {topName}
              </span>
            </div>
          )}
        </div>
        <p className="mt-12 text-sm text-mist">
          Not a cent of it was real. Yours does not have to be either.
        </p>
        <Link
          href="/products"
          className="mt-8 inline-block bg-bone px-8 py-4 text-sm font-medium text-ink transition-colors hover:bg-platinum active:scale-[0.98]"
        >
          Start Spending
        </Link>
      </motion.div>
    </div>
  );
}
