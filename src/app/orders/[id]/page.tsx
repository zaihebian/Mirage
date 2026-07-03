import type { Metadata } from "next";
import { OrderDetail } from "@/components/order-detail";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Order",
  path: "/orders",
  noIndex: true,
});

export default async function OrderPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <OrderDetail orderId={id} />;
}
