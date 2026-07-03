export const SITE_NAME = "MIRAGE";
export const SITE_TAGLINE = "The house of virtual acquisition";
export const SITE_DESCRIPTION =
  "Browse the world's most expensive luxury goods with real prices and imaginary checkout. Yachts, private jets, property, cars, jewelry, watches, and fashion from $58,000 to $480 million. No payment required.";

export const SITE_KEYWORDS = [
  "virtual luxury shopping",
  "luxury catalog",
  "superyacht prices",
  "private jet cost",
  "most expensive things",
  "imaginary shopping",
  "luxury spending simulator",
  "MIRAGE",
];

/** Canonical site URL. Set NEXT_PUBLIC_SITE_URL in production (e.g. https://mirage.example.com). */
export function siteUrl(): string {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
  if (fromEnv) return fromEnv;
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`;
  return "http://localhost:3000";
}

export function absoluteUrl(path: string): string {
  const base = siteUrl();
  return path.startsWith("/") ? `${base}${path}` : `${base}/${path}`;
}

export const DEFAULT_OG_IMAGE = "/products/lurssen-aurora.png";
