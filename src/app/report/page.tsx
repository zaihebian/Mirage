import type { Metadata } from "next";
import { ReportView } from "@/components/report-view";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Spending Report",
  description:
    "Track your imaginary lifetime luxury spend: totals by day, week, and month, spend by department, and a shareable spending card.",
  path: "/report",
});

export default function ReportPage() {
  return <ReportView />;
}
