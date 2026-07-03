import { Suspense } from "react";
import type { Metadata } from "next";
import { Catalogue } from "@/components/catalogue";
import { JsonLd } from "@/components/json-ld";
import { createMetadata } from "@/lib/seo";
import { collectionSchema } from "@/lib/schema";

export const metadata: Metadata = createMetadata({
  title: "Collection",
  description:
    "Browse 35 luxury items across yachts, private aircraft, property, cars, jewelry, watches, and fashion. Sorted highest price first, from $480M superyachts to haute couture.",
  path: "/products",
});

export default function ProductsPage() {
  return (
    <>
      <Suspense>
        <Catalogue />
      </Suspense>
      <JsonLd data={collectionSchema()} />
    </>
  );
}
