import { HOME } from "@/content/home";
import { PRICE_FROM, PRICE_UNIT, formatAud } from "@/lib/pricing/rates";

const words = (s: string) => s.trim().split(/\s+/).filter(Boolean).length;

const allText = () =>
  [
    HOME.h1,
    HOME.intro,
    ...HOME.trust,
    ...HOME.steps.flatMap((s) => [s.title, s.text]),
    ...HOME.rooms.flatMap((r) => [r.name, ...r.tasks]),
    HOME.notIncluded,
    ...HOME.services.flatMap((s) => [s.name, s.line]),
    ...HOME.areas.flatMap((a) => [a.name, a.text]),
    HOME.guarantee,
    ...HOME.faqs.flatMap((f) => [f.q, f.a]),
    HOME.finalCta,
  ].join(" ");

test("H1 names house cleaning and the four towns", () => {
  expect(HOME.h1).toMatch(/house cleaning/i);
  for (const t of ["Shellharbour", "Kiama", "Dapto", "Wollongong"]) expect(HOME.h1).toContain(t);
});

test("intro answers first: towns, starting prices and the end of lease guarantee in the first 100 words", () => {
  const first100 = HOME.intro.split(/\s+/).slice(0, 100).join(" ");
  for (const t of ["Shellharbour", "Kiama", "Dapto", "Wollongong", "$225", "$300"]) expect(first100).toContain(t);
  expect(first100).toMatch(/bond-clean guarantee/i);
});

test("total copy length is 900–1,300 words with 6–8 FAQs", () => {
  const n = words(allText());
  expect(n).toBeGreaterThanOrEqual(900);
  expect(n).toBeLessThanOrEqual(1300);
  expect(HOME.faqs.length).toBeGreaterThanOrEqual(6);
  expect(HOME.faqs.length).toBeLessThanOrEqual(8);
});

test("service tiles link to service pages and use the price module", () => {
  const slugs = HOME.services.map((s) => s.slug);
  expect(slugs).toEqual([
    "end-of-lease-cleaning",
    "regular-cleaning",
    "deep-cleaning",
    "carpet-steam-cleaning",
    "new-build-cleaning",
    "pressure-washing",
    "airbnb-cleaning",
    "office-cleaning",
  ]);
  for (const s of HOME.services) {
    expect(s.href).toBe(`/services/${s.slug}/`);
    expect(s.fromCents).toBe(PRICE_FROM[s.slug] ?? null);
    expect(s.unit).toBe(PRICE_UNIT[s.slug]);
  }
});

test("prices quoted in copy match the price module", () => {
  const text = allText();
  expect(text).toContain(formatAud(PRICE_FROM["regular-cleaning"]!));
  for (const p of ["$225", "$450", "$300", "$800", "$5", "$150"]) expect(text).toContain(p);
  for (const old of ["$60.50", "$211.75", "$190", "$410", "$181.50", "NDIS"]) expect(text).not.toContain(old);
});

test("no estimator copy suggests choosing a time or paying online", () => {
  const steps = HOME.steps.map((s) => `${s.title} ${s.text}`).join(" ");
  expect(steps).not.toMatch(/choose a day|time window|pay/i);
  expect(HOME.finalCta).not.toMatch(/choose a day/i);
});

test("guarantee states the published terms, scoped to end of lease, without promising the bond", () => {
  for (const t of [/end of lease/i, /24 hours/, /photos/, /48 hours/, /re-clean/i, /15 days/]) expect(HOME.guarantee).toMatch(t);
  expect(HOME.guarantee).toMatch(/cannot promise the return of your bond/);
  expect(HOME.guarantee).toMatch(/regular house cleaning has no re-clean guarantee/i);
});

test("trust strip has at most 4 items", () => {
  expect(HOME.trust.length).toBeLessThanOrEqual(4);
});

test("areas link all four hubs", () => {
  expect(HOME.areas.map((a) => a.href)).toEqual([
    "/locations/shellharbour/",
    "/locations/kiama/",
    "/locations/dapto/",
    "/locations/wollongong/",
  ]);
});

test("no reviews or cleaners at launch, and no unverified safety claims while LB8 is open", () => {
  expect(HOME.reviews).toEqual([]);
  expect(HOME.cleaners).toEqual([]);
  expect(allText()).not.toMatch(/police[- ]checked|insured/i);
});
