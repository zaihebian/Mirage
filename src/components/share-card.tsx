"use client";

import { useRef, useState } from "react";
import { toPng } from "html-to-image";
import { Check, DownloadSimple, LinkSimple } from "@phosphor-icons/react";
import type { Product } from "@/data/products";
import { formatPrice } from "@/lib/currency";
import { useCurrency } from "@/lib/use-currency";

interface ShareCardProps {
  displayName: string;
  total: number; // USD
  orderCount: number;
  topProduct?: Product;
}

export function ShareCard({ displayName, total, orderCount, topProduct }: ShareCardProps) {
  const currency = useCurrency();
  const cardRef = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [error, setError] = useState("");

  const name = displayName || "A private client";

  function shareUrl(): string {
    const params = new URLSearchParams({
      t: String(Math.round(total)),
      o: String(orderCount),
      c: currency,
      n: name,
    });
    if (topProduct) {
      params.set("p", `${topProduct.brand} ${topProduct.name}`);
      params.set("v", String(topProduct.price));
    }
    return `${window.location.origin}/share?${params.toString()}`;
  }

  async function handleCopyLink() {
    setError("");
    try {
      await navigator.clipboard.writeText(shareUrl());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setError("Could not copy. Your browser blocked clipboard access.");
    }
  }

  async function handleDownload() {
    if (!cardRef.current) return;
    setError("");
    setDownloading(true);
    try {
      const dataUrl = await toPng(cardRef.current, { pixelRatio: 2 });
      const a = document.createElement("a");
      a.href = dataUrl;
      a.download = "mirage-spending-report.png";
      a.click();
    } catch {
      setError("Image generation failed. Try again.");
    } finally {
      setDownloading(false);
    }
  }

  return (
    <div>
      {/* The card itself: a real DOM component, rendered to PNG on download */}
      <div
        ref={cardRef}
        className="border border-line bg-ink-raised p-8 md:p-10"
      >
        <p className="font-serif text-lg tracking-[0.28em] text-bone">MIRAGE</p>
        <p className="mt-8 text-xs uppercase tracking-[0.2em] text-mist">
          {name} has virtually spent
        </p>
        <p className="price mt-4 text-4xl font-medium tracking-tight text-bone md:text-5xl">
          {formatPrice(total, currency)}
        </p>
        <div className="mt-8 border-t border-line pt-6">
          <div className="flex items-baseline justify-between gap-4">
            <span className="text-xs text-mist">Orders placed</span>
            <span className="price text-sm text-bone">{orderCount}</span>
          </div>
          {topProduct && (
            <div className="mt-3 flex items-baseline justify-between gap-4">
              <span className="text-xs text-mist">Finest acquisition</span>
              <span className="max-w-[60%] text-right text-sm text-bone">
                {topProduct.brand} {topProduct.name}
              </span>
            </div>
          )}
        </div>
        <p className="mt-8 text-[10px] leading-relaxed text-mist">
          No money changed hands. MIRAGE, the house of virtual acquisition.
        </p>
      </div>

      <div className="mt-4 flex flex-col gap-3 sm:flex-row">
        <button
          onClick={handleDownload}
          disabled={downloading}
          className="flex flex-1 items-center justify-center gap-2 bg-bone px-6 py-3.5 text-sm font-medium text-ink transition-colors hover:bg-platinum active:scale-[0.98] disabled:opacity-60"
        >
          <DownloadSimple size={16} weight="bold" />
          {downloading ? "Rendering..." : "Download Image"}
        </button>
        <button
          onClick={handleCopyLink}
          className="flex flex-1 items-center justify-center gap-2 border border-line px-6 py-3.5 text-sm text-bone transition-colors hover:border-platinum active:scale-[0.98]"
        >
          {copied ? (
            <>
              <Check size={16} weight="bold" /> Copied
            </>
          ) : (
            <>
              <LinkSimple size={16} weight="light" /> Copy Link
            </>
          )}
        </button>
      </div>
      {error && <p className="mt-3 text-xs text-red-400">{error}</p>}
    </div>
  );
}
