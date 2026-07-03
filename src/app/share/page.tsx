import { Suspense } from "react";
import type { Metadata } from "next";
import { SharedReport } from "@/components/shared-report";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Shared Spending Report",
  description: "A shared MIRAGE spending summary. Real prices, imaginary ownership.",
  path: "/share",
  noIndex: true,
});

export default function SharePage() {
  return (
    <Suspense>
      <SharedReport />
    </Suspense>
  );
}
