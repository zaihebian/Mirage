export type Currency = "USD" | "EUR" | "GBP" | "JPY" | "CNY";

export const CURRENCIES: { id: Currency; label: string }[] = [
  { id: "USD", label: "US Dollar" },
  { id: "EUR", label: "Euro" },
  { id: "GBP", label: "British Pound" },
  { id: "JPY", label: "Japanese Yen" },
  { id: "CNY", label: "Chinese Yuan" },
];

// Fixed conversion rates from USD. All money here is virtual anyway.
const RATES: Record<Currency, number> = {
  USD: 1,
  EUR: 0.92,
  GBP: 0.79,
  JPY: 155,
  CNY: 7.2,
};

const ZERO_DECIMAL: Currency[] = ["JPY", "CNY"];

export function formatPrice(usd: number, currency: Currency = "USD"): string {
  const value = usd * RATES[currency];
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: ZERO_DECIMAL.includes(currency) || value >= 1000 ? 0 : 2,
  }).format(value);
}

/** Compact form for share cards and headlines, e.g. "$1.2B", "$480M". */
export function formatPriceCompact(usd: number, currency: Currency = "USD"): string {
  const value = usd * RATES[currency];
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(value);
}
