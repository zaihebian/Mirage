"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, Minus, Plus } from "@phosphor-icons/react";
import { useStore } from "@/lib/store";

export function PurchaseActions({ productId }: { productId: string }) {
  const router = useRouter();
  const addToCart = useStore((s) => s.addToCart);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  function handleAdd() {
    addToCart(productId, qty);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1600);
  }

  function handleBuyNow() {
    addToCart(productId, qty);
    router.push("/checkout");
  }

  return (
    <div className="mt-8">
      <div className="flex items-stretch gap-3">
        <div
          className="flex items-center border border-line"
          role="group"
          aria-label="Quantity"
        >
          <button
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            className="px-3 py-3 text-mist transition-colors hover:text-bone active:scale-[0.96]"
            aria-label="Decrease quantity"
          >
            <Minus size={14} weight="light" />
          </button>
          <span className="price w-8 text-center text-sm text-bone">{qty}</span>
          <button
            onClick={() => setQty((q) => q + 1)}
            className="px-3 py-3 text-mist transition-colors hover:text-bone active:scale-[0.96]"
            aria-label="Increase quantity"
          >
            <Plus size={14} weight="light" />
          </button>
        </div>
        <button
          onClick={handleAdd}
          className="flex flex-1 items-center justify-center gap-2 bg-bone px-6 py-3 text-sm font-medium text-ink transition-colors hover:bg-platinum active:scale-[0.98]"
        >
          {added ? (
            <>
              <Check size={16} weight="bold" /> Added
            </>
          ) : (
            "Add to Cart"
          )}
        </button>
      </div>
      <button
        onClick={handleBuyNow}
        className="mt-3 w-full border border-line px-6 py-3 text-sm text-bone transition-colors hover:border-platinum active:scale-[0.98]"
      >
        Buy Now
      </button>
    </div>
  );
}
