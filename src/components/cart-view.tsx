"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, X } from "@phosphor-icons/react";
import { getProduct } from "@/data/products";
import { formatPrice } from "@/lib/currency";
import { useStore, cartTotal } from "@/lib/store";
import { useCurrency } from "@/lib/use-currency";

export function CartView() {
  const cart = useStore((s) => s.cart);
  const setQty = useStore((s) => s.setQty);
  const removeFromCart = useStore((s) => s.removeFromCart);
  const currency = useCurrency();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return (
      <div className="mx-auto max-w-[1400px] px-4 py-12 md:px-8 md:py-16">
        <h1 className="font-serif text-4xl text-bone md:text-5xl">Cart</h1>
        <div className="mt-10 h-40 animate-pulse bg-ink-raised" />
      </div>
    );
  }

  const items = cart
    .map((i) => ({ ...i, product: getProduct(i.productId) }))
    .filter((i) => i.product !== undefined);

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-[1400px] px-4 py-12 md:px-8 md:py-16">
        <h1 className="font-serif text-4xl text-bone md:text-5xl">Cart</h1>
        <div className="mt-24 pb-24 text-center">
          <p className="font-serif text-2xl text-bone">
            Nothing here. Your imagination deserves better.
          </p>
          <p className="mt-3 text-sm text-mist">
            The collection starts at $58,000 and only goes up.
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

  const total = cartTotal(cart);

  return (
    <div className="mx-auto max-w-[1400px] px-4 py-12 md:px-8 md:py-16">
      <h1 className="font-serif text-4xl text-bone md:text-5xl">Cart</h1>

      <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <ul className="divide-y divide-line border-y border-line">
            {items.map(({ product, qty }) => (
              <li key={product!.id} className="flex gap-5 py-6">
                <Link
                  href={`/products/${product!.id}`}
                  className="relative block h-28 w-[89px] shrink-0 overflow-hidden bg-ink-raised"
                >
                  <Image
                    src={product!.image}
                    alt={`${product!.brand} ${product!.name}`}
                    fill
                    sizes="89px"
                    className="object-cover"
                  />
                </Link>
                <div className="flex min-w-0 flex-1 flex-col justify-between">
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <p className="text-xs uppercase tracking-[0.14em] text-mist">
                        {product!.brand}
                      </p>
                      <Link
                        href={`/products/${product!.id}`}
                        className="mt-1 block truncate text-bone hover:text-platinum"
                      >
                        {product!.name}
                      </Link>
                    </div>
                    <button
                      onClick={() => removeFromCart(product!.id)}
                      className="p-1 text-mist transition-colors hover:text-bone"
                      aria-label={`Remove ${product!.name}`}
                    >
                      <X size={16} weight="light" />
                    </button>
                  </div>
                  <div className="flex items-end justify-between gap-4">
                    <div
                      className="flex items-center border border-line"
                      role="group"
                      aria-label="Quantity"
                    >
                      <button
                        onClick={() => setQty(product!.id, qty - 1)}
                        className="px-2.5 py-2 text-mist transition-colors hover:text-bone"
                        aria-label="Decrease quantity"
                      >
                        <Minus size={12} weight="light" />
                      </button>
                      <span className="price w-7 text-center text-sm text-bone">
                        {qty}
                      </span>
                      <button
                        onClick={() => setQty(product!.id, qty + 1)}
                        className="px-2.5 py-2 text-mist transition-colors hover:text-bone"
                        aria-label="Increase quantity"
                      >
                        <Plus size={12} weight="light" />
                      </button>
                    </div>
                    <p className="price text-lg font-medium text-bone">
                      {formatPrice(product!.price * qty, currency)}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-4">
          <div className="border border-line p-6 lg:sticky lg:top-24">
            <div className="flex items-baseline justify-between">
              <span className="text-sm text-mist">Total</span>
              <span className="price text-2xl font-medium text-bone">
                {formatPrice(total, currency)}
              </span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-mist">
              No tax, no shipping, no money. It is all imaginary.
            </p>
            <Link
              href="/checkout"
              className="mt-6 block bg-bone px-6 py-4 text-center text-sm font-medium text-ink transition-colors hover:bg-platinum active:scale-[0.98]"
            >
              Proceed to Checkout
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
