// Single source of every price on the site (PRD FR20). All amounts are GST-inclusive AUD cents
// unless a name says otherwise. Tiers follow the agreed Roma Cleaning price structure (LB6 still
// needs owner sign-off for NSW). Every published figure is a starting price; the final quote and
// scope are confirmed once the property's actual size and condition are verified.

/** Property sizes with a published price. Anything larger or unusual is quote-only. */
export type PropertySize = "studio" | "1-bed" | "2-bed" | "3-bed" | "4-bed";

export type PropertyTier = { size: PropertySize; label: string; endOfLeaseCents: number };

/** End of lease and deep cleaning share one price and one checklist. */
export const PROPERTY_TIERS: readonly PropertyTier[] = [
  { size: "studio", label: "Studio", endOfLeaseCents: 30000 },
  { size: "1-bed", label: "1 bedroom", endOfLeaseCents: 37500 },
  { size: "2-bed", label: "2 bedrooms", endOfLeaseCents: 48000 },
  { size: "3-bed", label: "3 bedrooms", endOfLeaseCents: 60000 },
  { size: "4-bed", label: "4 bedrooms", endOfLeaseCents: 80000 },
];

/** Regular house cleaning is 75% of the End of Lease price for the same property size. */
export const REGULAR_SHARE_PERCENT = 75;

export type TierService = "end-of-lease-cleaning" | "deep-cleaning" | "regular-cleaning";

export function isPropertySize(value: string): value is PropertySize {
  return PROPERTY_TIERS.some((t) => t.size === value);
}

export function getTier(size: PropertySize): PropertyTier {
  const tier = PROPERTY_TIERS.find((t) => t.size === size);
  if (!tier) throw new RangeError(`No published price for property size "${size}"; quote only`);
  return tier;
}

/** GST-inclusive starting price for a tiered service and property size. */
export function tierPriceCents(service: TierService, size: PropertySize): number {
  const eol = getTier(size).endOfLeaseCents;
  return service === "regular-cleaning" ? (eol * REGULAR_SHARE_PERCENT) / 100 : eol;
}

/** GST-exclusive amount (GST is 1/11 of an inclusive price), rounded to the nearest cent. */
export function exGstCents(inclCents: number): number {
  return Math.round((inclCents * 10) / 11);
}

// ---------------------------------------------------------------------------
// Cleaning extras: charged only for work outside the agreed scope of the booked clean.

export const EXTRAS = {
  carpetRoom1to3Cents: 7000,
  carpetRoom4PlusCents: 6000,
  carpetMinimumCents: 14000,
  ovenCents: 8000, // two-stage oven clean, per oven
  windowCents: 2500, // per window
  slidingDoorCents: 3500, // sliding glass door, per door
  windowSillCents: 900, // per window
  rangeTopCents: 5000, // range top degreasing, per range top
  fridgeSingleDoorCents: 7000,
  fridgeTwoDoorCents: 10000,
  showerScreenCents: 5000, // soap scum and hard-water mark removal, per screen
} as const;

/** Carpet steam cleaning: $70 a room for 1–3 rooms with a $140 minimum; from 4 rooms, $60 for every room. */
export function carpetCents(rooms: number): number {
  if (!Number.isInteger(rooms) || rooms < 1) throw new RangeError(`Carpet rooms must be a whole number of at least 1; got ${rooms}`);
  if (rooms >= 4) return rooms * EXTRAS.carpetRoom4PlusCents;
  return Math.max(rooms * EXTRAS.carpetRoom1to3Cents, EXTRAS.carpetMinimumCents);
}

// ---------------------------------------------------------------------------
// Area-priced services.

export const AREA_RATES = {
  newBuildPerSqmCents: 500, // per m² of covered building area
  pressureWashingPerSqmCents: 500,
  drivewayMinimumCents: 15000,
} as const;

function assertArea(sqm: number) {
  if (!Number.isFinite(sqm) || sqm <= 0) throw new RangeError(`Area must be a positive number of square metres; got ${sqm}`);
}

/**
 * New build cleaning for developers, by covered building area. Includes window cleaning and
 * pressure washing at the front, back and sides, so the driveway minimum never applies here.
 */
export function newBuildCents(coveredSqm: number): number {
  assertArea(coveredSqm);
  return Math.round(coveredSqm * AREA_RATES.newBuildPerSqmCents);
}

/** Standalone pressure washing by area; a driveway job carries the $150 minimum. */
export function pressureWashingCents(sqm: number, opts: { driveway: boolean }): number {
  assertArea(sqm);
  const base = Math.round(sqm * AREA_RATES.pressureWashingPerSqmCents);
  return opts.driveway ? Math.max(base, AREA_RATES.drivewayMinimumCents) : base;
}

// ---------------------------------------------------------------------------
// Unrelated published rates, unchanged by the tier update.

export const AIRBNB = {
  fromCents: 12100,
  linenPerBedroomCents: 3000,
  urgentCents: 5000,
} as const;

/** Lowest published starting price per service slug. Office cleaning is quoted per site (absent). */
export const PRICE_FROM: Record<string, number | undefined> = {
  "end-of-lease-cleaning": tierPriceCents("end-of-lease-cleaning", "studio"),
  "deep-cleaning": tierPriceCents("deep-cleaning", "studio"),
  "regular-cleaning": tierPriceCents("regular-cleaning", "studio"),
  "carpet-steam-cleaning": EXTRAS.carpetMinimumCents,
  "airbnb-cleaning": AIRBNB.fromCents,
  "new-build-cleaning": AREA_RATES.newBuildPerSqmCents, // per m²
  "pressure-washing": AREA_RATES.pressureWashingPerSqmCents, // per m²
};

/** Price unit for slugs whose starting price is not a whole job. */
export const PRICE_UNIT: Record<string, string | undefined> = {
  "new-build-cleaning": "per m²",
  "pressure-washing": "per m²",
};

const group = (whole: number) => String(whole).replace(/\B(?=(\d{3})+(?!\d))/g, ",");

/** "$300" for whole dollars, "$281.25" otherwise, "$1,000" with thousands separators. */
export function formatAud(cents: number): string {
  const whole = Math.trunc(cents / 100);
  const rest = Math.abs(cents % 100);
  return rest === 0 ? `$${group(whole)}` : `$${group(whole)}.${String(rest).padStart(2, "0")}`;
}

/** Always two decimals, for tables that show ex/incl GST side by side: "$272.73", "$300.00". */
export function formatAudCents(cents: number): string {
  return `$${group(Math.trunc(cents / 100))}.${String(Math.abs(cents % 100)).padStart(2, "0")}`;
}

// Ready-made strings used across copy, so every page quotes the same figures.
const tierFrom = (s: TierService) => formatAud(tierPriceCents(s, "studio"));
const tierTop = (s: TierService) => formatAud(tierPriceCents(s, "4-bed"));

export const PRICE_TEXT = {
  eolFrom: tierFrom("end-of-lease-cleaning"), // $300
  eolTop: tierTop("end-of-lease-cleaning"), // $800
  deepFrom: tierFrom("deep-cleaning"), // $300
  regularFrom: tierFrom("regular-cleaning"), // $225
  regularTop: tierTop("regular-cleaning"), // $600
  regular3Bed: formatAud(tierPriceCents("regular-cleaning", "3-bed")), // $450
  tier1Bed: formatAud(tierPriceCents("end-of-lease-cleaning", "1-bed")), // $375
  eol2Bed: formatAud(tierPriceCents("end-of-lease-cleaning", "2-bed")), // $480
  tier3Bed: formatAud(tierPriceCents("end-of-lease-cleaning", "3-bed")), // $600
  carpet1to3: formatAud(EXTRAS.carpetRoom1to3Cents), // $70
  carpet4Plus: formatAud(EXTRAS.carpetRoom4PlusCents), // $60
  carpetMin: formatAud(EXTRAS.carpetMinimumCents), // $140
  carpet3Rooms: formatAud(carpetCents(3)), // $210
  carpet4Rooms: formatAud(carpetCents(4)), // $240
  driveway20: formatAud(pressureWashingCents(20, { driveway: true })), // $150
  driveway40: formatAud(pressureWashingCents(40, { driveway: true })), // $200
  newBuild200: formatAud(newBuildCents(200)), // $1,000
  perSqm: formatAud(AREA_RATES.newBuildPerSqmCents), // $5
  drivewayMin: formatAud(AREA_RATES.drivewayMinimumCents), // $150
  airbnbFrom: formatAud(AIRBNB.fromCents), // $121
  oven: formatAud(EXTRAS.ovenCents),
  window: formatAud(EXTRAS.windowCents),
  slidingDoor: formatAud(EXTRAS.slidingDoorCents),
  windowSill: formatAud(EXTRAS.windowSillCents),
  rangeTop: formatAud(EXTRAS.rangeTopCents),
  fridgeSingle: formatAud(EXTRAS.fridgeSingleDoorCents),
  fridgeDouble: formatAud(EXTRAS.fridgeTwoDoorCents),
  showerScreen: formatAud(EXTRAS.showerScreenCents),
} as const;

/** Customer-facing carpet rule in one sentence. */
export const CARPET_RULE = `${PRICE_TEXT.carpet1to3} a room for 1–3 rooms (${PRICE_TEXT.carpetMin} minimum), or ${PRICE_TEXT.carpet4Plus} a room for every room from 4 rooms`;

/** Every cleaning extra, for lists and tables. */
export const EXTRAS_LIST: { name: string; price: string }[] = [
  { name: "Carpet steam cleaning", price: CARPET_RULE },
  { name: "Two-stage oven cleaning", price: `${PRICE_TEXT.oven} per oven` },
  { name: "Window cleaning", price: `${PRICE_TEXT.window} per window` },
  { name: "Sliding glass door cleaning", price: `${PRICE_TEXT.slidingDoor} per door` },
  { name: "Window sill cleaning", price: `${PRICE_TEXT.windowSill} per window` },
  { name: "Range top degreasing", price: `${PRICE_TEXT.rangeTop} per range top` },
  { name: "Fridge cleaning", price: `${PRICE_TEXT.fridgeSingle} single-door, ${PRICE_TEXT.fridgeDouble} two-door` },
  { name: "Shower screen soap scum and hard-water mark removal", price: `${PRICE_TEXT.showerScreen} per screen` },
];
