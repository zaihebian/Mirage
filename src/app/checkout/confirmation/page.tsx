import { Suspense } from "react";
import type { Metadata } from "next";
import { ConfirmationView } from "@/components/confirmation-view";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Order Confirmed",
  path: "/checkout/confirmation",
  noIndex: true,
});

export default function ConfirmationPage() {
  return (
    <Suspense>
      <ConfirmationView />
    </Suspense>
  );
}
