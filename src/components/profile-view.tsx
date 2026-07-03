"use client";

import { useEffect, useState } from "react";
import { CURRENCIES, type Currency } from "@/lib/currency";
import { useStore } from "@/lib/store";

export function ProfileView() {
  const displayName = useStore((s) => s.displayName);
  const currency = useStore((s) => s.currency);
  const setDisplayName = useStore((s) => s.setDisplayName);
  const setCurrency = useStore((s) => s.setCurrency);
  const clearAll = useStore((s) => s.clearAll);

  const [mounted, setMounted] = useState(false);
  const [confirmingClear, setConfirmingClear] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-12 md:px-8 md:py-16">
        <h1 className="font-serif text-4xl text-bone md:text-5xl">Profile</h1>
        <div className="mt-10 h-40 animate-pulse bg-ink-raised" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-12 md:px-8 md:py-16">
      <h1 className="font-serif text-4xl text-bone md:text-5xl">Profile</h1>
      <p className="mt-3 text-mist">
        No account, no password. Everything lives in this browser.
      </p>

      <div className="mt-12 space-y-10">
        <div>
          <label htmlFor="display-name" className="block text-sm text-bone">
            Display name
          </label>
          <p className="mt-1 text-xs text-mist">
            Appears on your delivery slip and share card.
          </p>
          <input
            id="display-name"
            type="text"
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
            placeholder="Valued Client"
            maxLength={40}
            className="mt-3 w-full border border-line bg-transparent px-4 py-3 text-sm text-bone placeholder:text-mist focus:border-platinum focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="currency" className="block text-sm text-bone">
            Currency
          </label>
          <p className="mt-1 text-xs text-mist">
            Every price on the site converts instantly.
          </p>
          <select
            id="currency"
            value={currency}
            onChange={(e) => setCurrency(e.target.value as Currency)}
            className="mt-3 w-full border border-line bg-ink px-4 py-3 text-sm text-bone focus:border-platinum focus:outline-none"
          >
            {CURRENCIES.map((c) => (
              <option key={c.id} value={c.id}>
                {c.id}, {c.label}
              </option>
            ))}
          </select>
        </div>

        <div className="border-t border-line pt-10">
          <h2 className="text-sm text-bone">Clear everything</h2>
          <p className="mt-1 text-xs leading-relaxed text-mist">
            Erases your cart, orders, and name from this browser. The fortune you
            spent disappears with it.
          </p>
          {confirmingClear ? (
            <div className="mt-4 flex gap-3">
              <button
                onClick={() => {
                  clearAll();
                  setConfirmingClear(false);
                }}
                className="border border-red-400/40 px-6 py-3 text-sm text-red-400 transition-colors hover:border-red-400 active:scale-[0.98]"
              >
                Yes, Erase It All
              </button>
              <button
                onClick={() => setConfirmingClear(false)}
                className="border border-line px-6 py-3 text-sm text-bone transition-colors hover:border-platinum active:scale-[0.98]"
              >
                Keep My Fortune
              </button>
            </div>
          ) : (
            <button
              onClick={() => setConfirmingClear(true)}
              className="mt-4 border border-line px-6 py-3 text-sm text-mist transition-colors hover:border-red-400/60 hover:text-red-400 active:scale-[0.98]"
            >
              Clear Data
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
