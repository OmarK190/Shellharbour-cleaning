// Visible prices, structured data and retired routes stay consistent with lib/pricing/rates.ts.
import { SERVICES } from "@/content/services";
import { CITY_SERVICES } from "@/content/cityServices";
import { HUBS } from "@/content/locations";
import { GUIDES } from "@/content/guides";
import { POSTS } from "@/content/blog";
import { HOME } from "@/content/home";
import { factsList } from "@/content/facts";
import { END_OF_LEASE_CHECKLIST } from "@/content/checklist";
import { QUOTE_PROMISE, GUARANTEE } from "@/content/policy";
import { PAGES } from "@/lib/seo/registry";
import { buildLlmsTxt } from "@/lib/seo/llms";
import { serviceOfferJsonLd } from "@/lib/seo/schema";
import { PROPERTY_TIERS, tierPriceCents } from "@/lib/pricing/rates";
import { RETIRED_ROUTES } from "@/config/retired-routes";

const corpus = () =>
  JSON.stringify([SERVICES, CITY_SERVICES, HUBS, GUIDES, POSTS, HOME, factsList(), PAGES, buildLlmsTxt()]);

test("no stale prices or retired NDIS references remain in public content", () => {
  const text = corpus();
  for (const stale of ["$60.50", "$211.75", "$190", "$410", "$181.50", "$50 per room", "$50 a room", "$55 an hour", "GST-free", "NDIS", "ndis"]) {
    expect(text, stale).not.toContain(stale);
  }
});

test("no blanket re-clean promise: regular cleaning states it has no re-clean guarantee", () => {
  const regular = SERVICES.find((s) => s.slug === "regular-cleaning")!;
  expect(regular.guarantee).toContain(GUARANTEE.regular);
  expect(JSON.stringify(regular)).not.toMatch(/free re-clean|re-clean those areas/i);
  for (const s of SERVICES.filter((x) => x.slug !== "end-of-lease-cleaning")) expect(s.guarantee).not.toContain("bond-clean guarantee.");
  expect(JSON.stringify(corpus())).not.toMatch(/every clean carries a free re-clean|every clean is covered by our free re-clean/i);
});

test("bond-clean guarantee is end of lease only and never promises the bond", () => {
  const eol = SERVICES.find((s) => s.slug === "end-of-lease-cleaning")!;
  expect(eol.guarantee).toContain(GUARANTEE.endOfLease);
  expect(eol.guarantee).toContain(GUARANTEE.noBondPromise);
  expect(corpus()).not.toMatch(/guarantee(d)? (your|the) bond (back|refund)/i);
});

test("end of lease and deep share one checklist; priced services carry the quote promise", () => {
  const eol = SERVICES.find((s) => s.slug === "end-of-lease-cleaning")!;
  const deep = SERVICES.find((s) => s.slug === "deep-cleaning")!;
  expect(eol.includes).toBe(END_OF_LEASE_CHECKLIST);
  expect(deep.includes).toBe(END_OF_LEASE_CHECKLIST);
  expect(eol.quoteOnly?.length).toBeGreaterThan(0);
  expect(QUOTE_PROMISE).toMatch(/^We quote upfront, keep our prices firm and stand by our cleaning standards\./);
  expect(QUOTE_PROMISE).toMatch(/get your approval before starting\.$/);
});

test("extras already on the end of lease checklist are not offered again on end of lease or deep", () => {
  for (const slug of ["end-of-lease-cleaning", "deep-cleaning"]) {
    const addOns = SERVICES.find((s) => s.slug === slug)!.addOns.join(" ");
    for (const included of ["Two-stage oven", "Window sill", "Range top", "Shower screen"]) expect(addOns, `${slug}: ${included}`).not.toContain(included);
  }
});

test("service structured data matches the pricing module", () => {
  for (const slug of ["end-of-lease-cleaning", "deep-cleaning", "regular-cleaning"] as const) {
    const offer = serviceOfferJsonLd(slug, slug, "https://x/") as { priceSpecification: { minPrice: number; valueAddedTaxIncluded: boolean }[] };
    expect(offer.priceSpecification.map((p) => p.minPrice)).toEqual(PROPERTY_TIERS.map((t) => tierPriceCents(slug, t.size) / 100));
    for (const p of offer.priceSpecification) expect(p.valueAddedTaxIncluded).toBe(true);
  }
  for (const slug of ["new-build-cleaning", "pressure-washing"]) {
    const offer = serviceOfferJsonLd(slug, slug, "https://x/") as { priceSpecification: { price: number; unitCode: string } };
    expect(offer.priceSpecification).toMatchObject({ price: 5, unitCode: "MTK" });
  }
  expect(serviceOfferJsonLd("carpet-steam-cleaning", "c", "https://x/")).toMatchObject({ priceSpecification: { minPrice: 140 } });
  expect(serviceOfferJsonLd("office-cleaning", "o", "https://x/")).toBeNull();
});

test("new services are registered, in the sitemap registry and on hub pages", () => {
  for (const slug of ["new-build-cleaning", "pressure-washing"]) {
    expect(PAGES.some((p) => p.path === `/services/${slug}/` && p.indexable)).toBe(true);
    expect(HUBS.some((h) => h.services.includes(slug))).toBe(true);
    expect(SERVICES.find((s) => s.slug === slug)!.cta.href).toBe(`/contact/?service=${slug}`);
  }
});

test("retired routes are unregistered and redirect to registered pages", () => {
  expect(RETIRED_ROUTES.map((r) => r.source).sort()).toEqual(["/blog/does-ndis-cover-cleaning/", "/services/ndis-cleaning-services/", "/wollongong/ndis-cleaning-services/"]);
  const registered = new Set(PAGES.map((p) => p.path));
  for (const r of RETIRED_ROUTES) {
    expect(registered.has(r.source), r.source).toBe(false);
    expect(registered.has(r.destination), r.destination).toBe(true);
  }
});
