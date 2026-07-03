"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { getProduct } from "@/data/products";
import { formatPrice } from "@/lib/currency";
import { useStore } from "@/lib/store";
import { useCurrency } from "@/lib/use-currency";
import { useNow } from "@/lib/use-now";
import { currentStatus } from "@/lib/tracking";

const DATE_FMT = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  hour: "numeric",
  minute: "2-digit",
});

export function OrdersView() {
  const orders = useStore((s) => s.orders);
  const currency = useCurrency();
  const now = useNow();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return (
      <div className="mx-auto max-w-[1400px] px-4 py-12 md:px-8 md:py-16">
        <h1 className="font-serif text-4xl text-bone md:text-5xl">Orders</h1>
        <div className="mt-10 h-40 animate-pulse bg-ink-raised" />
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="mx-auto max-w-[1400px] px-4 py-12 md:px-8 md:py-16">
        <h1 className="font-serif text-4xl text-bone md:text-5xl">Orders</h1>
        <div className="mt-24 pb-24 text-center">
          <p className="font-serif text-2xl text-bone">
            No acquisitions on record.
          </p>
          <p className="mt-3 text-sm text-mist">
            Your first order takes about thirty seconds and zero dollars.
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
      <h1 className="font-serif text-4xl text-bone md:text-5xl">Orders</h1>
      <p className="mt-3 text-mist">
        {orders.length === 1 ? "One acquisition" : `${orders.length} acquisitions`} on
        record, most recent first.
      </p>

      <ul className="mt-10 space-y-6">
        {orders.map((order) => {
          const status = currentStatus(order.createdAt, now);
          const previews = order.items.slice(0, 3);
          const extra = order.items.length - previews.length;
          return (
            <li key={order.id}>
              <Link
                href={`/orders/${order.id}`}
                className="group block border border-line p-5 transition-colors hover:border-platinum md:p-6"
              >
                <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
                  <div className="flex items-center gap-4">
                    <div className="flex -space-x-3">
                      {previews.map((item) => {
                        const p = getProduct(item.productId);
                        if (!p) return null;
                        return (
                          <div
                            key={item.productId}
                            className="relative h-16 w-[51px] shrink-0 overflow-hidden border border-ink bg-ink-raised"
                          >
                            <Image
                              src={p.image}
                              alt={p.name}
                              fill
                              sizes="51px"
                              className="object-cover"
                            />
                          </div>
                        );
                      })}
                    </div>
                    <div>
                      <p className="price text-sm text-mist">{order.number}</p>
                      <p className="mt-1 text-sm text-bone">
                        {DATE_FMT.format(order.createdAt)}
                        {extra > 0 && (
                          <span className="text-mist"> and {extra} more</span>
                        )}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between gap-8 md:justify-end">
                    <span
                      className={`text-sm ${
                        status === "Delivered" ? "text-platinum" : "text-mist"
                      }`}
                    >
                      {status}
                    </span>
                    <span className="price text-xl font-medium text-bone">
                      {formatPrice(order.total, currency)}
                    </span>
                  </div>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
