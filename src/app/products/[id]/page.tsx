import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PRODUCTS, PRODUCTS_BY_PRICE, CATEGORY_LABELS, getProduct } from "@/data/products";
import { Price } from "@/components/price";
import { ProductCard } from "@/components/product-card";
import { PurchaseActions } from "@/components/purchase-actions";
import { JsonLd } from "@/components/json-ld";
import { createMetadata } from "@/lib/seo";
import { breadcrumbSchema, productSchema } from "@/lib/schema";
import { formatPrice } from "@/lib/currency";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ id: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const product = getProduct(id);
  if (!product) return { title: "Not found" };
  const title = `${product.brand} ${product.name}`;
  const description = `${product.description} Listed at ${formatPrice(product.price)} on MIRAGE.`;
  return createMetadata({
    title,
    description,
    path: `/products/${product.id}`,
    image: product.image,
    type: "article",
  });
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = getProduct(id);
  if (!product) notFound();

  const related = PRODUCTS_BY_PRICE.filter(
    (p) => p.category === product.category && p.id !== product.id
  ).slice(0, 3);

  return (
    <div className="mx-auto max-w-[1400px] px-4 py-10 md:px-8 md:py-16">
      <nav className="text-sm text-mist" aria-label="Breadcrumb">
        <Link href="/products" className="hover:text-bone">
          Collection
        </Link>
        <span className="mx-2">/</span>
        <Link
          href={`/products?category=${product.category}`}
          className="hover:text-bone"
        >
          {CATEGORY_LABELS[product.category]}
        </Link>
      </nav>

      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <div className="relative aspect-[4/5] w-full overflow-hidden bg-ink-raised">
            <Image
              src={product.image}
              alt={`${product.brand} ${product.name}`}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-24">
            <p className="text-sm uppercase tracking-[0.18em] text-mist">
              {product.brand}
            </p>
            <h1 className="mt-3 font-serif text-4xl leading-tight text-bone md:text-5xl">
              {product.name}
            </h1>
            <Price
              usd={product.price}
              className="mt-8 block text-4xl font-medium tracking-tight text-bone md:text-5xl"
            />

            <PurchaseActions productId={product.id} />

            <p className="mt-10 leading-relaxed text-mist">{product.description}</p>

            <div className="mt-10 border-t border-line pt-8">
              <h2 className="text-sm uppercase tracking-[0.14em] text-mist">
                Specifications
              </h2>
              <dl className="mt-5 grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2">
                {product.specs.map((spec) => (
                  <div key={spec.label}>
                    <dt className="text-xs text-mist">{spec.label}</dt>
                    <dd className="mt-1 text-sm text-bone">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-24 border-t border-line pt-16">
          <h2 className="text-2xl tracking-tight text-bone md:text-3xl">
            Also in {CATEGORY_LABELS[product.category]}
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </section>
      )}
      <JsonLd
        data={[
          productSchema(product),
          breadcrumbSchema([
            { name: "Collection", path: "/products" },
            {
              name: CATEGORY_LABELS[product.category],
              path: `/products?category=${product.category}`,
            },
            { name: product.name, path: `/products/${product.id}` },
          ]),
        ]}
      />
    </div>
  );
}
