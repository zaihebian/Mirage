"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { CATEGORY_LABELS, getProduct, type Category } from "@/data/products";
import { formatPrice, formatPriceCompact } from "@/lib/currency";
import { useStore, type Order } from "@/lib/store";
import { useCurrency } from "@/lib/use-currency";
import { ShareCard } from "@/components/share-card";

const DATE_FMT = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
});

function spentSince(orders: Order[], since: number): number {
  return orders
    .filter((o) => o.createdAt >= since)
    .reduce((sum, o) => sum + o.total, 0);
}

export function ReportView() {
  const orders = useStore((s) => s.orders);
  const displayName = useStore((s) => s.displayName);
  const currency = useCurrency();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const stats = useMemo(() => {
    const total = orders.reduce((sum, o) => sum + o.total, 0);
    const dayStart = new Date().setHours(0, 0, 0, 0);
    const weekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
    const monthAgo = Date.now() - 30 * 24 * 60 * 60 * 1000;

    let top: { productId: string; unitPrice: number } | null = null;
    const byCategory = new Map<Category, number>();
    for (const order of orders) {
      for (const item of order.items) {
        if (!top || item.unitPrice > top.unitPrice) top = item;
        const p = getProduct(item.productId);
        if (p) {
          byCategory.set(
            p.category,
            (byCategory.get(p.category) ?? 0) + item.unitPrice * item.qty
          );
        }
      }
    }
    const categories = [...byCategory.entries()].sort((a, b) => b[1] - a[1]);
    const maxCategory = categories[0]?.[1] ?? 1;

    return {
      total,
      today: spentSince(orders, dayStart),
      week: spentSince(orders, weekAgo),
      month: spentSince(orders, monthAgo),
      topProduct: top ? getProduct(top.productId) : undefined,
      categories,
      maxCategory,
    };
  }, [orders]);

  if (!mounted) {
    return (
      <div className="mx-auto max-w-[1400px] px-4 py-12 md:px-8 md:py-16">
        <h1 className="font-serif text-4xl text-bone md:text-5xl">Spending Report</h1>
        <div className="mt-10 h-64 animate-pulse bg-ink-raised" />
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="mx-auto max-w-[1400px] px-4 py-12 md:px-8 md:py-16">
        <h1 className="font-serif text-4xl text-bone md:text-5xl">Spending Report</h1>
        <div className="mt-24 pb-24 text-center">
          <p className="font-serif text-2xl text-bone">
            You have spent exactly nothing.
          </p>
          <p className="mt-3 text-sm text-mist">
            Admirable restraint, but this is not the place for it.
          </p>
          <Link
            href="/products"
            className="mt-8 inline-block bg-bone px-8 py-4 text-sm font-medium text-ink transition-colors hover:bg-platinum active:scale-[0.98]"
          >
            View the Collection
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1400px] px-4 py-12 md:px-8 md:py-16">
      <h1 className="font-serif text-4xl text-bone md:text-5xl">Spending Report</h1>
      <p className="mt-3 text-mist">
        A full accounting of money that never existed.
      </p>

      {/* Lifetime total: the giant number */}
      <section className="mt-14 border-y border-line py-14 text-center md:py-20">
        <p className="text-xs uppercase tracking-[0.2em] text-mist">
          Lifetime spend
        </p>
        <p className="price mt-6 text-5xl font-medium tracking-tight text-bone sm:text-7xl lg:text-8xl">
          {formatPrice(stats.total, currency)}
        </p>
        <p className="mt-6 text-sm text-mist">
          Across {orders.length === 1 ? "one order" : `${orders.length} orders`}. Not
          a cent of it real.
        </p>
      </section>

      {/* Period breakdowns */}
      <section className="grid grid-cols-1 divide-y divide-line border-b border-line sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        {[
          { label: "Today", value: stats.today },
          { label: "Past 7 days", value: stats.week },
          { label: "Past 30 days", value: stats.month },
        ].map((period) => (
          <div key={period.label} className="px-2 py-8 text-center sm:py-10">
            <p className="text-xs uppercase tracking-[0.14em] text-mist">
              {period.label}
            </p>
            <p className="price mt-3 text-2xl font-medium text-bone md:text-3xl">
              {formatPriceCompact(period.value, currency)}
            </p>
          </div>
        ))}
      </section>

      <div className="mt-16 grid grid-cols-1 gap-16 lg:grid-cols-12">
        <div className="lg:col-span-7">
          {/* Most expensive purchase */}
          {stats.topProduct && (
            <section>
              <h2 className="text-sm uppercase tracking-[0.14em] text-mist">
                Most expensive purchase
              </h2>
              <Link
                href={`/products/${stats.topProduct.id}`}
                className="mt-4 block border border-line p-6 transition-colors hover:border-platinum"
              >
                <p className="text-xs uppercase tracking-[0.14em] text-mist">
                  {stats.topProduct.brand}
                </p>
                <p className="mt-2 font-serif text-2xl text-bone md:text-3xl">
                  {stats.topProduct.name}
                </p>
                <p className="price mt-4 text-2xl font-medium text-bone">
                  {formatPrice(stats.topProduct.price, currency)}
                </p>
              </Link>
            </section>
          )}

          {/* Spend by category */}
          <section className="mt-14">
            <h2 className="text-sm uppercase tracking-[0.14em] text-mist">
              Spend by department
            </h2>
            <ul className="mt-5 space-y-5">
              {stats.categories.map(([cat, amount]) => (
                <li key={cat}>
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="text-sm text-bone">{CATEGORY_LABELS[cat]}</span>
                    <span className="price text-sm text-mist">
                      {formatPriceCompact(amount, currency)}
                    </span>
                  </div>
                  <div
                    className="mt-2 h-px bg-platinum"
                    style={{
                      width: `${Math.max(2, (amount / stats.maxCategory) * 100)}%`,
                    }}
                    aria-hidden
                  />
                </li>
              ))}
            </ul>
          </section>

          {/* Chronological order list */}
          <section className="mt-14">
            <h2 className="text-sm uppercase tracking-[0.14em] text-mist">
              Order history
            </h2>
            <ul className="mt-5 divide-y divide-line border-y border-line">
              {orders.map((order) => (
                <li key={order.id}>
                  <Link
                    href={`/orders/${order.id}`}
                    className="flex items-baseline justify-between gap-4 py-4 transition-colors hover:text-platinum"
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="price text-xs text-mist">
                        {DATE_FMT.format(order.createdAt)}
                      </span>
                      <span className="price text-sm text-bone">{order.number}</span>
                    </span>
                    <span className="price text-sm text-bone">
                      {formatPrice(order.total, currency)}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Share card generator */}
        <div className="lg:col-span-5">
          <h2 className="text-sm uppercase tracking-[0.14em] text-mist">
            Share your restraint
          </h2>
          <div className="mt-4">
            <ShareCard
              displayName={displayName}
              total={stats.total}
              orderCount={orders.length}
              topProduct={stats.topProduct}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
