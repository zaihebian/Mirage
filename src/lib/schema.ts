import { CATEGORIES, PRODUCTS, type Product } from "@/data/products";
import { SITE_DESCRIPTION, SITE_NAME, SITE_TAGLINE, absoluteUrl, siteUrl } from "@/lib/site";

export const SITE_FAQ = [
  {
    question: "What is MIRAGE?",
    answer:
      "MIRAGE is a virtual luxury shopping website where you browse real-world luxury goods at real prices and simulate purchases with no payment, shipping, or debt. It is an imaginary checkout experience for yachts, private aircraft, property, cars, jewelry, watches, and fashion.",
  },
  {
    question: "Is MIRAGE a real store?",
    answer:
      "No. MIRAGE does not sell anything. Every price is real, every purchase is imaginary. No money changes hands and nothing is delivered.",
  },
  {
    question: "What can you buy on MIRAGE?",
    answer:
      "MIRAGE lists 35 luxury items across seven departments: yachts, private aircraft, property, cars, jewelry, watches, and fashion. Prices range from about $58,000 to $480 million USD.",
  },
  {
    question: "How does checkout work?",
    answer:
      "Add items to an unlimited cart, proceed to checkout with a pre-filled fictional address and a Private Client Account, and confirm instantly. Orders appear in your history with a simulated delivery timeline.",
  },
  {
    question: "Does MIRAGE cost money?",
    answer:
      "MIRAGE is free to use. There is no payment step, no account fee, and no real transaction at any point.",
  },
] as const;

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: siteUrl(),
    description: SITE_DESCRIPTION,
    slogan: SITE_TAGLINE,
  };
}

export function webSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: siteUrl(),
    description: SITE_DESCRIPTION,
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${absoluteUrl("/products")}?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function faqSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: SITE_FAQ.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function productSchema(product: Product) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `${product.brand} ${product.name}`,
    description: product.description,
    image: absoluteUrl(product.image),
    brand: {
      "@type": "Brand",
      name: product.brand,
    },
    category: product.category,
    offers: {
      "@type": "Offer",
      price: product.price,
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      url: absoluteUrl(`/products/${product.id}`),
      seller: {
        "@type": "Organization",
        name: SITE_NAME,
      },
    },
  };
}

export function collectionSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "The MIRAGE Collection",
    description:
      "Thirty-five luxury acquisitions across seven departments, sorted by highest price.",
    url: absoluteUrl("/products"),
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: PRODUCTS.length,
      itemListElement: PRODUCTS.map((product, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: absoluteUrl(`/products/${product.id}`),
        name: `${product.brand} ${product.name}`,
      })),
    },
  };
}

export function breadcrumbSchema(
  items: { name: string; path: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function categoryLabelsForSchema() {
  return CATEGORIES.map((c) => c.label).join(", ");
}
