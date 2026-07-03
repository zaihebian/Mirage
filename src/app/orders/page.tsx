import type { Metadata } from "next";
import { OrdersView } from "@/components/orders-view";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Orders",
  path: "/orders",
  noIndex: true,
});

export default function OrdersPage() {
  return <OrdersView />;
}
