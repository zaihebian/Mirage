"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Vault } from "@phosphor-icons/react";
import { getProduct } from "@/data/products";
import { formatPrice } from "@/lib/currency";
import { useStore, cartTotal } from "@/lib/store";
import { useCurrency } from "@/lib/use-currency";

export function CheckoutView() {
  const router = useRouter();
  const cart = useStore((s) => s.cart);
  const displayName = useStore((s) => s.displayName);
  const placeOrder = useStore((s) => s.placeOrder);
  const currency = useCurrency();
  const [mounted, setMounted] = useState(false);
  const [placing, setPlacing] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-12 md:px-8 md:py-16">
        <h1 className="font-serif text-4xl text-bone md:text-5xl">Checkout</h1>
        <div className="mt-10 h-64 animate-pulse bg-ink-raised" />
      </div>
    );
  }

  if (cart.length === 0 && !placing) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-12 md:px-8 md:py-16">
        <h1 className="font-serif text-4xl text-bone md:text-5xl">Checkout</h1>
        <div className="mt-24 pb-24 text-center">
          <p className="font-serif text-2xl text-bone">There is nothing to buy yet.</p>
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

  const items = cart
    .map((i) => ({ ...i, product: getProduct(i.productId) }))
    .filter((i) => i.product !== undefined);
  const total = cartTotal(cart);
  const name = displayName || "Valued Client";

  function handleConfirm() {
    setPlacing(true);
    const order = placeOrder(cart);
    router.push(`/checkout/confirmation?order=${order.id}`);
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 md:px-8 md:py-16">
      <h1 className="font-serif text-4xl text-bone md:text-5xl">Checkout</h1>
      <p className="mt-3 text-mist">
        One step. We already know everything we need to know.
      </p>

      <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
        <section className="border border-line p-6">
          <h2 className="text-sm uppercase tracking-[0.14em] text-mist">Delivery</h2>
          <p className="mt-4 text-bone">{name}</p>
          <p className="mt-1 text-sm leading-relaxed text-mist">
            The Penthouse, 1 Imaginary Plaza
            <br />
            Cloud District, Sky 00001
            <br />
            Anywhere on Earth
          </p>
          <p className="mt-4 text-xs text-mist">
            White-glove delivery included. Nothing will actually arrive.
          </p>
        </section>

        <section className="border border-line p-6">
          <h2 className="text-sm uppercase tracking-[0.14em] text-mist">Payment</h2>
          <div className="mt-4 flex items-center gap-3">
            <Vault size={28} weight="light" className="text-platinum" />
            <div>
              <p className="text-bone">Private Client Account</p>
              <p className="text-xs text-mist">Unlimited funds, zero consequences</p>
            </div>
          </div>
          <p className="mt-4 text-xs text-mist">
            No card number. No billing address. No charge, ever.
          </p>
        </section>
      </div>

      <section className="mt-8 border border-line">
        <ul className="divide-y divide-line">
          {items.map(({ product, qty }) => (
            <li key={product!.id} className="flex items-center gap-4 p-4">
              <div className="relative h-16 w-[51px] shrink-0 overflow-hidden bg-ink-raised">
                <Image
                  src={product!.image}
                  alt={`${product!.brand} ${product!.name}`}
                  fill
                  sizes="51px"
                  className="object-cover"
                />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm text-bone">
                  {product!.brand} {product!.name}
                </p>
                <p className="price text-xs text-mist">Qty {qty}</p>
              </div>
              <p className="price text-sm text-bone">
                {formatPrice(product!.price * qty, currency)}
              </p>
            </li>
          ))}
        </ul>
        <div className="flex items-baseline justify-between border-t border-line p-4">
          <span className="text-sm text-mist">Total</span>
          <span className="price text-2xl font-medium text-bone">
            {formatPrice(total, currency)}
          </span>
        </div>
      </section>

      <button
        onClick={handleConfirm}
        disabled={placing}
        className="mt-8 w-full bg-bone px-6 py-5 text-sm font-medium text-ink transition-colors hover:bg-platinum active:scale-[0.99] disabled:opacity-60"
      >
        {placing ? "Confirming..." : "Confirm Purchase"}
      </button>
    </div>
  );
}
