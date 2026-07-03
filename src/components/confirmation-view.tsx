"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { animate, motion, useReducedMotion } from "motion/react";
import { formatPrice } from "@/lib/currency";
import { useStore } from "@/lib/store";
import { useCurrency } from "@/lib/use-currency";

function CountUpPrice({ usd }: { usd: number }) {
  const currency = useCurrency();
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(() =>
    reduce ? formatPrice(usd, currency) : formatPrice(0, currency)
  );

  useEffect(() => {
    if (reduce) {
      setDisplay(formatPrice(usd, currency));
      return;
    }
    const controls = animate(0, usd, {
      duration: 2.2,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setDisplay(formatPrice(Math.round(v), currency)),
    });
    return () => controls.stop();
  }, [usd, currency, reduce]);

  return (
    <span className="price block text-5xl font-medium tracking-tight text-bone sm:text-7xl lg:text-8xl">
      {display}
    </span>
  );
}

export function ConfirmationView() {
  const params = useSearchParams();
  const orderId = params.get("order");
  const orders = useStore((s) => s.orders);
  const reduce = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return <div className="min-h-[70dvh]" />;
  }

  const order = orders.find((o) => o.id === orderId) ?? orders[0];

  if (!order) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-24 text-center md:px-8">
        <p className="font-serif text-2xl text-bone">No order to celebrate yet.</p>
        <Link
          href="/products"
          className="mt-8 inline-block bg-bone px-8 py-4 text-sm font-medium text-ink transition-colors hover:bg-platinum active:scale-[0.98]"
        >
          View the Collection
        </Link>
      </div>
    );
  }

  const pieceCount = order.items.reduce((n, i) => n + i.qty, 0);

  return (
    <div className="flex min-h-[calc(100dvh-4rem)] flex-col items-center justify-center px-4 py-20 text-center md:px-8">
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      >
        <p className="text-xs uppercase tracking-[0.2em] text-mist">
          Order {order.number}
        </p>
        <h1 className="mt-6 font-serif text-4xl text-bone md:text-5xl">
          Order confirmed. You just spent
        </h1>
      </motion.div>

      <motion.div
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="mt-8"
      >
        <CountUpPrice usd={order.total} />
      </motion.div>

      <motion.div
        initial={reduce ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: reduce ? 0 : 1.6, ease: [0.16, 1, 0.3, 1] }}
        className="mt-10 max-w-md"
      >
        <p className="text-sm leading-relaxed text-mist">
          {pieceCount === 1 ? "One piece" : `${pieceCount} pieces`} now virtually
          yours. Your Private Client Account was not charged, because it does not
          exist.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href={`/orders/${order.id}`}
            className="w-full bg-bone px-8 py-4 text-sm font-medium text-ink transition-colors hover:bg-platinum active:scale-[0.98] sm:w-auto"
          >
            Track Delivery
          </Link>
          <Link
            href="/products"
            className="w-full border border-line px-8 py-4 text-sm text-bone transition-colors hover:border-platinum active:scale-[0.98] sm:w-auto"
          >
            Keep Spending
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
