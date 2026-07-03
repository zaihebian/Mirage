import type { Metadata } from "next";
import { CartView } from "@/components/cart-view";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Cart",
  path: "/cart",
  noIndex: true,
});

export default function CartPage() {
  return <CartView />;
}
