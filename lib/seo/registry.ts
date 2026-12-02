// Every indexable page registers here (architecture.md §4). Checks read this list:
// title ≤ 60, description ≤ 155, one URL per primary keyword, content-sourced dates.
import type { Metadata } from "next";
import { buildMeta } from "./meta";
import { POSTS } from "@/content/blog";
import { FACTS_UPDATED } from "@/content/facts";
import { SERVICES } from "@/content/services";
import { HUBS } from "@/content/locations";
import { GUIDES } from "@/content/guides";
import { CITY_SERVICES } from "@/content/cityServices";

export { canonicalUrl } from "./meta";

export type PageType =
  | "home"
  | "service"
  | "hub"
  | "service-in-city"
  | "suburb"
  | "pricing"
  | "guide"
  | "checklist"
  | "blog"
  | "company"
  | "legal"
  | "facts"
  | "glossary"
  | "comparison";

export type PageEntry = {
  path: string;
  title: string;
  description: string;
  primaryKeyword: string;
  pageType: PageType;
  indexable: boolean;
  /** ISO date the content last changed — set by editors, never by the build (FR54). */
  updated: string;
};

export const PAGES: PageEntry[] = [
  {
    path: "/",
    title: "House Cleaning Illawarra | Shellharbour Cleaning",
    description:
      "House, end of lease, deep and new build cleaning in Shellharbour, Kiama, Dapto and Wollongong. Regular cleans from $225, end of lease from $300, incl. GST.",
    primaryKeyword: "house cleaning illawarra",
    pageType: "home",
    indexable: true,
    updated: "2026-11-30",
  },
];

const V1 = "2026-11-19";
/** Pricing and service-structure update. */
const PRICING_UPDATE = "2026-11-30";

PAGES.push(
  {
    path: "/services/",
    title: "Cleaning Services Illawarra | Shellharbour Cleaning",
    description: "Every Shellharbour Cleaning service with its starting price: regular, deep, end of lease, carpet, new build, pressure washing, Airbnb and office cleaning.",
    primaryKeyword: "cleaning services illawarra",
    pageType: "company",
    indexable: true,
    updated: PRICING_UPDATE,
  },
  ...SERVICES.map(
    (s): PageEntry => ({
      path: `/services/${s.slug}/`,
      title: s.title,
      description: s.description,
      primaryKeyword: s.name.toLowerCase(),
      pageType: "service",
      indexable: true,
      updated: PRICING_UPDATE,
    }),
  ),
  {
    path: "/locations/",
    title: "Areas We Clean | Shellharbour, Kiama, Dapto, Wollongong",
    description: "Shellharbour Cleaning serves Shellharbour City, Kiama Municipality, the Dapto district and Wollongong. Find your suburb and see your price.",
    primaryKeyword: "cleaners illawarra",
    pageType: "company",
    indexable: true,
    updated: V1,
  },
  ...HUBS.map(
    (h): PageEntry => ({
      path: `/locations/${h.slug}/`,
      title: h.title,
      description: h.description,
      primaryKeyword: `cleaners ${h.slug}`,
      pageType: "hub",
      indexable: true,
      updated: PRICING_UPDATE,
    }),
  ),
  {
    path: "/pricing/",
    title: "Cleaning Prices Illawarra | Starting Prices, GST Incl.",
    description: "Shellharbour Cleaning starting prices: end of lease and deep $300–$800, regular $225–$600 by property size, carpet $70 a room. Ex and incl GST.",
    primaryKeyword: "cleaning prices illawarra",
    pageType: "pricing",
    indexable: true,
    updated: PRICING_UPDATE,
  },
  {
    path: "/book-now/",
    title: "Cleaning Price Estimator | Shellharbour Cleaning",
    description: "Pick your service and property size to see a Shellharbour Cleaning starting price for homes in Shellharbour, Kiama, Dapto and Wollongong.",
    primaryKeyword: "book a cleaner illawarra",
    pageType: "pricing",
    indexable: true,
    updated: PRICING_UPDATE,
  },
  {
    path: "/reviews/",
    title: "Shellharbour Cleaning Reviews",
    description: "Customer reviews for Shellharbour Cleaning in Shellharbour, Kiama, Dapto and Wollongong. Only real reviews with a source are published here.",
    primaryKeyword: "shellharbour cleaning reviews",
    pageType: "company",
    indexable: true,
    updated: PRICING_UPDATE,
  },
  {
    path: "/guarantee/",
    title: "Bond-Clean Guarantee | Shellharbour Cleaning",
    description: "End of lease cleans only: report a missed checklist item within 24 hours with photos and we re-clean free, with a refund if you are still unhappy.",
    primaryKeyword: "cleaning guarantee",
    pageType: "company",
    indexable: true,
    updated: PRICING_UPDATE,
  },
  {
    path: "/about/",
    title: "About Shellharbour Cleaning | Illawarra Cleaners",
    description: "Who Shellharbour Cleaning is, where we clean, how we price, and the facts behind the business, including our ABN.",
    primaryKeyword: "about shellharbour cleaning",
    pageType: "company",
    indexable: true,
    updated: PRICING_UPDATE,
  },
  {
    path: "/privacy/",
    title: "Privacy Policy | Shellharbour Cleaning",
    description: "How Shellharbour Cleaning collects, uses, stores and protects your personal information under the Australian Privacy Principles.",
    primaryKeyword: "shellharbour cleaning privacy policy",
    pageType: "legal",
    indexable: true,
    updated: V1,
  },
  {
    path: "/terms/",
    title: "Terms of Service | Shellharbour Cleaning",
    description: "The terms that apply to Shellharbour Cleaning jobs: quotes, pricing, extras, payment, cancellations, the bond-clean guarantee and refunds.",
    primaryKeyword: "shellharbour cleaning terms",
    pageType: "legal",
    indexable: true,
    updated: PRICING_UPDATE,
  },
  ...GUIDES.map(
    (g): PageEntry => ({ path: `/${g.slug}/`, title: g.title, description: g.description, primaryKeyword: g.primaryKeyword, pageType: g.pageType, indexable: true, updated: g.updated }),
  ),
  ...CITY_SERVICES.map(
    (c): PageEntry => ({
      path: `/${c.hub}/${c.service}/`,
      title: c.title,
      description: c.description,
      primaryKeyword: `${c.service.replace(/-/g, " ")} ${c.hub}`,
      pageType: "service-in-city",
      indexable: true,
      updated: PRICING_UPDATE,
    }),
  ),
  {
    path: "/faq/",
    title: "Cleaning FAQ | Shellharbour Cleaning",
    description: "Answers about quotes, prices, payment, cancellations and the bond-clean guarantee for Shellharbour Cleaning in Shellharbour, Kiama, Dapto and Wollongong.",
    primaryKeyword: "shellharbour cleaning faq",
    pageType: "company",
    indexable: true,
    updated: PRICING_UPDATE,
  },
  {
    path: "/contact/",
    title: "Contact Shellharbour Cleaning",
    description: "Contact Shellharbour Cleaning for a quote: hours, service areas in Shellharbour, Kiama, Dapto and Wollongong, and our ABN.",
    primaryKeyword: "contact shellharbour cleaning",
    pageType: "company",
    indexable: true,
    updated: PRICING_UPDATE,
  },
  {
    path: "/facts/",
    title: "Shellharbour Cleaning Facts | Prices, Areas, ABN",
    description:
      "Verified facts about Shellharbour Cleaning: services, starting prices, service areas in the Illawarra, hours, ABN, guarantee and payment terms.",
    primaryKeyword: "shellharbour cleaning",
    pageType: "facts",
    indexable: true,
    updated: FACTS_UPDATED,
  },
  {
    path: "/blog/",
    title: "Cleaning Guides and Price Advice | Shellharbour Cleaning",
    description:
      "Cleaning prices, end of lease advice and carpet cleaning guides for Wollongong, Shellharbour, Kiama and Dapto, written by Shellharbour Cleaning.",
    primaryKeyword: "cleaning advice illawarra",
    pageType: "blog",
    indexable: true,
    updated: POSTS.map((p) => p.updated).sort().at(-1)!,
  },
  ...POSTS.map(
    (p): PageEntry => ({
      path: `/blog/${p.slug}/`,
      title: p.title,
      description: p.description,
      primaryKeyword: p.primaryKeyword,
      pageType: "blog",
      indexable: true,
      updated: p.updated,
    }),
  ),
);

export function getPage(path: string): PageEntry {
  const page = PAGES.find((p) => p.path === path);
  if (!page) throw new Error(`Page not registered: ${path}`);
  return page;
}

export function pageMeta(path: string, opts: { image?: string; imageAlt?: string } = {}): Metadata {
  const page = getPage(path);
  return buildMeta({ path, title: page.title, description: page.description, ...opts });
}

