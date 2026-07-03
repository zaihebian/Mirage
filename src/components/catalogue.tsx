"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { MagnifyingGlass } from "@phosphor-icons/react";
import { CATEGORIES, PRODUCTS, type Category } from "@/data/products";
import { ProductCard } from "@/components/product-card";

type SortKey = "price-desc" | "price-asc" | "brand";

const SORT_OPTIONS: { id: SortKey; label: string }[] = [
  { id: "price-desc", label: "Highest price" },
  { id: "price-asc", label: "Lowest price" },
  { id: "brand", label: "Brand A to Z" },
];

type PriceBand = "all" | "under-1m" | "1m-10m" | "10m-100m" | "over-100m";

const PRICE_BANDS: { id: PriceBand; label: string; min: number; max: number }[] = [
  { id: "all", label: "Any price", min: 0, max: Infinity },
  { id: "under-1m", label: "Under $1M", min: 0, max: 1_000_000 },
  { id: "1m-10m", label: "$1M to $10M", min: 1_000_000, max: 10_000_000 },
  { id: "10m-100m", label: "$10M to $100M", min: 10_000_000, max: 100_000_000 },
  { id: "over-100m", label: "$100M and up", min: 100_000_000, max: Infinity },
];

export function Catalogue() {
  const params = useSearchParams();
  const initialCategory = params.get("category");
  const initialQuery = params.get("q") ?? "";

  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState<Category | "all">(
    CATEGORIES.some((c) => c.id === initialCategory)
      ? (initialCategory as Category)
      : "all"
  );
  const [band, setBand] = useState<PriceBand>("all");
  const [sort, setSort] = useState<SortKey>("price-desc");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const { min, max } = PRICE_BANDS.find((b) => b.id === band)!;
    const filtered = PRODUCTS.filter((p) => {
      if (category !== "all" && p.category !== category) return false;
      if (p.price < min || p.price >= max) return false;
      if (q && !`${p.brand} ${p.name}`.toLowerCase().includes(q)) return false;
      return true;
    });
    return filtered.sort((a, b) => {
      if (sort === "price-asc") return a.price - b.price;
      if (sort === "brand") return a.brand.localeCompare(b.brand);
      return b.price - a.price;
    });
  }, [query, category, band, sort]);

  return (
    <div className="mx-auto max-w-[1400px] px-4 py-12 md:px-8 md:py-16">
      <div className="max-w-2xl">
        <h1 className="font-serif text-4xl text-bone md:text-5xl">The Collection</h1>
        <p className="mt-3 text-mist">
          Thirty-five acquisitions across seven departments, highest price first.
        </p>
      </div>

      {/* Filter bar */}
      <div className="mt-10 flex flex-col gap-4 border-y border-line py-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Category filter">
          <button
            onClick={() => setCategory("all")}
            className={`px-3 py-1.5 text-sm transition-colors ${
              category === "all"
                ? "bg-bone text-ink"
                : "text-mist hover:text-bone"
            }`}
          >
            All
          </button>
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              onClick={() => setCategory(c.id)}
              className={`px-3 py-1.5 text-sm transition-colors ${
                category === c.id
                  ? "bg-bone text-ink"
                  : "text-mist hover:text-bone"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <MagnifyingGlass
              size={16}
              weight="light"
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-mist"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search brand or piece"
              aria-label="Search the collection"
              className="w-56 border border-line bg-transparent py-2 pl-9 pr-3 text-sm text-bone placeholder:text-mist focus:border-platinum focus:outline-none"
            />
          </div>
          <select
            value={band}
            onChange={(e) => setBand(e.target.value as PriceBand)}
            aria-label="Price range"
            className="border border-line bg-ink py-2 pl-3 pr-8 text-sm text-bone focus:border-platinum focus:outline-none"
          >
            {PRICE_BANDS.map((b) => (
              <option key={b.id} value={b.id}>
                {b.label}
              </option>
            ))}
          </select>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortKey)}
            aria-label="Sort order"
            className="border border-line bg-ink py-2 pl-3 pr-8 text-sm text-bone focus:border-platinum focus:outline-none"
          >
            {SORT_OPTIONS.map((s) => (
              <option key={s.id} value={s.id}>
                {s.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {results.length === 0 ? (
        <div className="py-32 text-center">
          <p className="font-serif text-2xl text-bone">Nothing at that price.</p>
          <p className="mt-3 text-sm text-mist">
            Loosen the filters. The collection starts at $58,000 and ends at
            $480,000,000.
          </p>
          <button
            onClick={() => {
              setQuery("");
              setCategory("all");
              setBand("all");
            }}
            className="mt-8 border border-line px-6 py-3 text-sm text-bone transition-colors hover:border-platinum active:scale-[0.98]"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <>
          <p className="price mt-6 text-xs text-mist">
            {results.length} of {PRODUCTS.length} pieces
          </p>
          <div className="mt-6 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {results.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
