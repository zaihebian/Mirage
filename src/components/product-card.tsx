"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import type { Product } from "@/data/products";
import { CATEGORY_LABELS } from "@/data/products";
import { formatPrice } from "@/lib/currency";
import { useCurrency } from "@/lib/use-currency";

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const currency = useCurrency();
  const reduce = useReducedMotion();

  return (
    <motion.article
      initial={reduce ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: (index % 4) * 0.05, ease: [0.16, 1, 0.3, 1] }}
      className="group"
    >
      <Link href={`/products/${product.id}`} className="block">
        <div className="relative aspect-[4/5] overflow-hidden bg-ink-raised">
          <Image
            src={product.image}
            alt={`${product.brand} ${product.name}`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
        </div>
        <div className="pt-4">
          <p className="text-xs uppercase tracking-[0.14em] text-mist">
            {product.brand}
          </p>
          <h3 className="mt-1 text-base text-bone">{product.name}</h3>
          <div className="mt-2 flex items-baseline justify-between gap-4">
            <p className="price text-lg font-medium text-bone">
              {formatPrice(product.price, currency)}
            </p>
            <p className="text-xs text-mist">{CATEGORY_LABELS[product.category]}</p>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
