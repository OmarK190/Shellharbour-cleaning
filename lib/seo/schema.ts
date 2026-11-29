// JSON-LD builders (architecture.md §5). Plain objects; render with <JsonLd>.
import { SITE, siteUrl, isResolved, BUSINESS_RATING, BUSINESS_PROFILES, type Hub } from "@/config/site";
import { PRICE_FROM, PRICE_UNIT, PROPERTY_TIERS, tierPriceCents, type TierService } from "@/lib/pricing/rates";

type Json = Record<string, unknown>;

const orgId = () => `${siteUrl()}/#organization`;
const businessId = () => `${siteUrl()}/#business`;

export function organizationJsonLd(): Json {
  const o: Json = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": orgId(),
    name: SITE.name,
    url: `${siteUrl()}/`,
    logo: `${siteUrl()}${SITE.logo}`,
    description: SITE.description,
    knowsAbout: [
      "House cleaning",
      "End of lease cleaning",
      "Deep cleaning",
      "Carpet steam cleaning",
      "New build cleaning",
      "Pressure washing",
      "Airbnb cleaning",
      "Office cleaning",
    ],
  };
  if (SITE.foundingDate) o.foundingDate = SITE.foundingDate;
  if (BUSINESS_PROFILES.length) o.sameAs = BUSINESS_PROFILES;
  if (SITE.founder) o.founder = { "@type": "Person", name: SITE.founder.name };
  return o;
}

export function websiteJsonLd(): Json {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl()}/#website`,
    url: `${siteUrl()}/`,
    name: SITE.name,
    publisher: { "@id": orgId() },
    inLanguage: "en-AU",
  };
}

export function localBusinessJsonLd(areaServed: Hub[]): Json {
  const lb: Json = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "HouseCleaning"],
    "@id": businessId(),
    name: SITE.name,
    url: `${siteUrl()}/`,
    image: `${siteUrl()}${SITE.logo}`,
    description: SITE.description,
    parentOrganization: { "@id": orgId() },
    priceRange: "$$",
    areaServed: areaServed.map((h) => ({ "@type": "City", name: `${h.name}, NSW` })),
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: SITE.hours.open,
        closes: SITE.hours.close,
      },
    ],
  };
  if (isResolved(SITE.phone)) lb.telephone = SITE.phone.e164;
  if (isResolved(SITE.address) && SITE.address) lb.address = { "@type": "PostalAddress", ...SITE.address };
  if (isResolved(SITE.email)) lb.email = SITE.email;
  if (BUSINESS_PROFILES.length) lb.sameAs = BUSINESS_PROFILES;
  if (BUSINESS_RATING && BUSINESS_RATING.count >= 5) {
    lb.aggregateRating = { "@type": "AggregateRating", ratingValue: BUSINESS_RATING.value, reviewCount: BUSINESS_RATING.count };
  }
  return lb;
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${siteUrl()}${item.path}`,
    })),
  };
}

export function faqJsonLd(faqs: { q: string; a: string }[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

export function articleJsonLd(a: {
  path: string;
  headline: string;
  description: string;
  published: string;
  updated: string;
  author: { name: string; role: string };
}): Json {
  // The team byline is an Organization; a named author becomes a Person once the owner supplies one.
  const isTeam = /team$/i.test(a.author.name);
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.headline,
    description: a.description,
    datePublished: a.published,
    dateModified: a.updated,
    author: isTeam
      ? { "@type": "Organization", name: a.author.name, url: `${siteUrl()}/` }
      : { "@type": "Person", name: a.author.name, jobTitle: a.author.role },
    publisher: { "@id": orgId() },
    mainEntityOfPage: `${siteUrl()}${a.path}`,
    image: `${siteUrl()}/images/og-default.png`,
    inLanguage: "en-AU",
  };
}

export function personJsonLd(p: { name: string; role: string; linkedin: string }): Json {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: p.name,
    jobTitle: p.role,
    worksFor: { "@id": orgId() },
    sameAs: [p.linkedin],
  };
}

const TIERED: TierService[] = ["end-of-lease-cleaning", "deep-cleaning", "regular-cleaning"];
const dollars = (cents: number) => cents / 100;

/**
 * Offer for a service's published starting price, from the pricing module (GST included).
 * Tiered services list each property-size tier; area-priced services use a per-m² unit price.
 * Returns null for services quoted per site.
 */
export function serviceOfferJsonLd(slug: string, name: string, url: string): Json | null {
  const from = PRICE_FROM[slug];
  if (from === undefined) return null;
  const base = { "@type": "Offer", name, url, priceCurrency: "AUD" };
  if ((TIERED as string[]).includes(slug)) {
    const service = slug as TierService;
    return {
      ...base,
      priceSpecification: PROPERTY_TIERS.map((t) => ({
        "@type": "PriceSpecification",
        name: `${t.label}, starting price`,
        minPrice: dollars(tierPriceCents(service, t.size)),
        priceCurrency: "AUD",
        valueAddedTaxIncluded: true,
      })),
    };
  }
  if (PRICE_UNIT[slug] === "per m²") {
    return {
      ...base,
      priceSpecification: { "@type": "UnitPriceSpecification", price: dollars(from), priceCurrency: "AUD", unitCode: "MTK", unitText: "m²", valueAddedTaxIncluded: true },
    };
  }
  return { ...base, priceSpecification: { "@type": "PriceSpecification", minPrice: dollars(from), priceCurrency: "AUD", valueAddedTaxIncluded: true } };
}
