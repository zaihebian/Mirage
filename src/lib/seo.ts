import type { Metadata } from "next";
import {
  SITE_DESCRIPTION,
  SITE_NAME,
  DEFAULT_OG_IMAGE,
  absoluteUrl,
  siteUrl,
} from "@/lib/site";

interface PageMetaOptions {
  title: string;
  description?: string;
  path?: string;
  /** Path under public/, e.g. /products/foo.png */
  image?: string;
  noIndex?: boolean;
  type?: "website" | "article";
}

export function createMetadata({
  title,
  description = SITE_DESCRIPTION,
  path = "/",
  image = DEFAULT_OG_IMAGE,
  noIndex = false,
  type = "website",
}: PageMetaOptions): Metadata {
  const url = absoluteUrl(path);
  const imageUrl = absoluteUrl(image);

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      locale: "en_US",
      type,
      images: [{ url: imageUrl, width: 1024, height: 1280, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
  };
}

/** Root layout defaults shared across the site. */
export function rootMetadata(): Metadata {
  return {
    metadataBase: new URL(siteUrl()),
    title: {
      default: SITE_NAME,
      template: `%s | ${SITE_NAME}`,
    },
    description: SITE_DESCRIPTION,
    applicationName: SITE_NAME,
    category: "shopping",
    keywords: [
      "virtual luxury shopping",
      "luxury catalog",
      "superyacht",
      "private jet",
      "luxury cars",
      "high jewelry",
      "haute couture",
    ],
    authors: [{ name: SITE_NAME }],
    creator: SITE_NAME,
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: SITE_NAME,
      title: SITE_NAME,
      description: SITE_DESCRIPTION,
      images: [{ url: absoluteUrl(DEFAULT_OG_IMAGE), width: 1024, height: 1280 }],
    },
    twitter: {
      card: "summary_large_image",
      title: SITE_NAME,
      description: SITE_DESCRIPTION,
      images: [absoluteUrl(DEFAULT_OG_IMAGE)],
    },
    robots: { index: true, follow: true },
  };
}
