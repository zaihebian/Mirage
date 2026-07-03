"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Check } from "@phosphor-icons/react";
import { getProduct } from "@/data/products";
import { formatPrice } from "@/lib/currency";
import { useStore } from "@/lib/store";
import { useCurrency } from "@/lib/use-currency";
import { useNow } from "@/lib/use-now";
import {
  TRACKING_STEPS,
  currentStepIndex,
  stepTimestamp,
  estimatedDelivery,
} from "@/lib/tracking";

const DATE_FMT = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  hour: "numeric",
  minute: "2-digit",
});

const ETA_FMT = new Intl.DateTimeFormat("en-US", {
  weekday: "long",
  month: "long",
  day: "numeric",
});

export function OrderDetail({ orderId }: { orderId: string }) {
  const orders = useStore((s) => s.orders);
  const currency = useCurrency();
  const now = useNow(5000);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-12 md:px-8 md:py-16">
        <div className="h-64 animate-pulse bg-ink-raised" />
      </div>
    );
  }

  const order = orders.find((o) => o.id === orderId);

  if (!order) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-24 text-center md:px-8">
        <p className="font-serif text-2xl text-bone">
          That order is not in your records.
        </p>
        <Link
          href="/orders"
          className="mt-8 inline-block border border-line px-8 py-4 text-sm text-bone transition-colors hover:border-platinum active:scale-[0.98]"
        >
          Back to Orders
        </Link>
      </div>
    );
  }

  const stepIdx = currentStepIndex(order.createdAt, now);
  const delivered = stepIdx === TRACKING_STEPS.length - 1;
  const eta = estimatedDelivery(order.createdAt);

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 md:px-8 md:py-16">
      <nav className="text-sm text-mist" aria-label="Breadcrumb">
        <Link href="/orders" className="hover:text-bone">
          Orders
        </Link>
        <span className="mx-2">/</span>
        <span className="price">{order.number}</span>
      </nav>

      <div className="mt-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <h1 className="font-serif text-4xl text-bone md:text-5xl">
            {delivered ? "Delivered" : "On its way"}
          </h1>
          <p className="mt-3 text-sm text-mist">
            {delivered
              ? "Signature accepted. Enjoy what you never bought."
              : `Estimated arrival ${ETA_FMT.format(eta)}, ceremonial escort included.`}
          </p>
        </div>
        <p className="price text-3xl font-medium text-bone">
          {formatPrice(order.total, currency)}
        </p>
      </div>

      {/* Tracking timeline */}
      <section className="mt-12 border border-line p-6 md:p-8">
        <ol className="relative">
          {TRACKING_STEPS.map((step, i) => {
            const reached = i <= stepIdx;
            const isCurrent = i === stepIdx && !delivered;
            const last = i === TRACKING_STEPS.length - 1;
            return (
              <li key={step.status} className="relative flex gap-5 pb-10 last:pb-0">
                {!last && (
                  <span
                    aria-hidden
                    className={`absolute left-[11px] top-7 h-[calc(100%-1.75rem)] w-px ${
                      i < stepIdx ? "bg-platinum" : "bg-line"
                    }`}
                  />
                )}
                <span
                  className={`relative z-10 flex h-6 w-6 shrink-0 items-center justify-center border ${
                    reached
                      ? "border-platinum bg-platinum text-ink"
                      : "border-line bg-ink text-mist"
                  }`}
                >
                  {reached && <Check size={12} weight="bold" />}
                </span>
                <div className="pt-0.5">
                  <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                    <p className={reached ? "text-bone" : "text-mist"}>
                      {step.status}
                      {isCurrent && (
                        <span className="ml-2 text-xs uppercase tracking-[0.14em] text-platinum">
                          Now
                        </span>
                      )}
                    </p>
                    {reached && (
                      <p className="price text-xs text-mist">
                        {DATE_FMT.format(stepTimestamp(order.createdAt, i))}
                      </p>
                    )}
                  </div>
                  <p className="mt-1 max-w-md text-sm leading-relaxed text-mist">
                    {step.detail}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      {/* Items */}
      <section className="mt-12">
        <h2 className="text-sm uppercase tracking-[0.14em] text-mist">
          In this order
        </h2>
        <ul className="mt-5 divide-y divide-line border-y border-line">
          {order.items.map((item) => {
            const p = getProduct(item.productId);
            if (!p) return null;
            return (
              <li key={item.productId} className="flex items-center gap-5 py-5">
                <Link
                  href={`/products/${p.id}`}
                  className="relative block h-20 w-16 shrink-0 overflow-hidden bg-ink-raised"
                >
                  <Image
                    src={p.image}
                    alt={`${p.brand} ${p.name}`}
                    fill
                    sizes="64px"
                    className="object-cover"
                  />
                </Link>
                <div className="min-w-0 flex-1">
                  <p className="text-xs uppercase tracking-[0.14em] text-mist">
                    {p.brand}
                  </p>
                  <Link
                    href={`/products/${p.id}`}
                    className="mt-1 block truncate text-bone hover:text-platinum"
                  >
                    {p.name}
                  </Link>
                  <p className="price mt-1 text-xs text-mist">Qty {item.qty}</p>
                </div>
                <p className="price text-lg text-bone">
                  {formatPrice(item.unitPrice * item.qty, currency)}
                </p>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
