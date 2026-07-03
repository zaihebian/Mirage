import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { CATEGORIES, PRODUCTS, PRODUCTS_BY_PRICE } from "@/data/products";
import { Price } from "@/components/price";
import { ProductCard } from "@/components/product-card";
import { HeroIntro } from "@/components/hero-intro";
import { SiteFaq } from "@/components/site-faq";
import { JsonLd } from "@/components/json-ld";
import { createMetadata } from "@/lib/seo";
import { faqSchema } from "@/lib/schema";

export const metadata: Metadata = createMetadata({
  title: "Virtual Luxury Shopping",
  description:
    "Browse yachts, private jets, property, cars, jewelry, watches, and fashion at real prices. Simulate unlimited luxury purchases with zero payment on MIRAGE.",
  path: "/",
});

const featured = PRODUCTS_BY_PRICE[0];

function categoryCover(categoryId: string) {
  // Skip the hero product so the same image never appears twice on the page.
  return PRODUCTS_BY_PRICE.find(
    (p) => p.category === categoryId && p.id !== featured.id
  )!;
}

export default function Home() {
  const topProducts = PRODUCTS_BY_PRICE.slice(1, 7);

  return (
    <div>
      {/* Hero: asymmetric split, most expensive product */}
      <section className="border-b border-line">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-10 px-4 pb-16 pt-14 md:grid-cols-12 md:gap-8 md:px-8 md:pb-24 md:pt-20">
          <HeroIntro className="flex flex-col justify-center md:col-span-5">
            <p className="text-xs uppercase tracking-[0.2em] text-mist">
              The house of virtual acquisition
            </p>
            <h1 className="mt-6 font-serif text-5xl leading-[1.05] text-bone md:text-6xl lg:text-7xl">
              Spend without consequence.
            </h1>
            <p className="mt-6 max-w-md text-base leading-relaxed text-mist">
              Real prices, imaginary ownership. Browse the most expensive things
              on earth and buy them all.
            </p>
            <div className="mt-10">
              <Link
                href="/products"
                className="inline-block bg-bone px-8 py-4 text-sm font-medium tracking-wide text-ink transition-transform hover:bg-platinum active:scale-[0.98]"
              >
                View the Collection
              </Link>
            </div>
          </HeroIntro>

          <div className="md:col-span-7">
            <Link href={`/products/${featured.id}`} className="group block">
              <div className="relative aspect-[4/5] max-h-[70vh] w-full overflow-hidden bg-ink-raised">
                <Image
                  src={featured.image}
                  alt={`${featured.brand} ${featured.name}`}
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 58vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <p className="text-sm text-mist">
                  {featured.brand}, {featured.name}
                </p>
                <Price usd={featured.price} className="text-xl font-medium text-bone" />
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Manifesto strip */}
      <section className="border-b border-line">
        <div className="mx-auto max-w-[1400px] px-4 py-20 md:px-8 md:py-28">
          <p className="mx-auto max-w-3xl text-center font-serif text-3xl leading-snug text-bone md:text-4xl">
            Own nothing. Covet everything. The world&apos;s most expensive
            objects, one imaginary checkout away.
          </p>
        </div>
      </section>

      {/* Category index: asymmetric tile grid */}
      <section className="border-b border-line">
        <div className="mx-auto max-w-[1400px] px-4 py-16 md:px-8 md:py-24">
          <h2 className="text-3xl tracking-tight text-bone md:text-4xl">
            Seven departments
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {CATEGORIES.map((cat, i) => {
              const cover = categoryCover(cat.id);
              const count = PRODUCTS.filter((p) => p.category === cat.id).length;
              const wide = i === 0 || i === 6;
              return (
                <Link
                  key={cat.id}
                  href={`/products?category=${cat.id}`}
                  className={`group relative block overflow-hidden bg-ink-raised ${
                    wide ? "lg:col-span-2 aspect-[8/5]" : "aspect-[4/3]"
                  }`}
                >
                  <Image
                    src={cover.image}
                    alt={cat.label}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover opacity-60 transition duration-700 ease-out group-hover:scale-[1.04] group-hover:opacity-75"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6">
                    <span className="text-xl text-bone">{cat.label}</span>
                    <span className="price text-sm text-mist">{count} pieces</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Highest-priced grid preview */}
      <section>
        <div className="mx-auto max-w-[1400px] px-4 py-16 md:px-8 md:py-24">
          <div className="flex items-end justify-between gap-6">
            <h2 className="text-3xl tracking-tight text-bone md:text-4xl">
              Priced beyond reason
            </h2>
            <Link
              href="/products"
              className="hidden text-sm text-mist underline-offset-4 hover:text-bone hover:underline md:block"
            >
              View the Collection
            </Link>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {topProducts.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
          <div className="mt-12 md:hidden">
            <Link
              href="/products"
              className="text-sm text-mist underline-offset-4 hover:text-bone hover:underline"
            >
              View the Collection
            </Link>
          </div>
        </div>
      </section>

      <SiteFaq />
      <JsonLd data={faqSchema()} />
    </div>
  );
}
