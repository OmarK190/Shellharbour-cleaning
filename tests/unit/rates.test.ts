import {
  PROPERTY_TIERS,
  PRICE_FROM,
  EXTRAS,
  AREA_RATES,
  AIRBNB,
  tierPriceCents,
  exGstCents,
  carpetCents,
  newBuildCents,
  pressureWashingCents,
  getTier,
  formatAud,
  formatAudCents,
  type PropertySize,
} from "@/lib/pricing/rates";

const pair = (cents: number) => `${formatAudCents(exGstCents(cents))} / ${formatAudCents(cents)}`;

describe("property-size tiers (agreed price table, GST-inclusive cents)", () => {
  const table: [PropertySize, string, string][] = [
    ["studio", "$272.73 / $300.00", "$204.55 / $225.00"],
    ["1-bed", "$340.91 / $375.00", "$255.68 / $281.25"],
    ["2-bed", "$436.36 / $480.00", "$327.27 / $360.00"],
    ["3-bed", "$545.45 / $600.00", "$409.09 / $450.00"],
    ["4-bed", "$727.27 / $800.00", "$545.45 / $600.00"],
  ];

  test.each(table)("%s: End of Lease/Deep %s, Regular %s (ex/incl GST)", (size, eol, regular) => {
    expect(pair(tierPriceCents("end-of-lease-cleaning", size))).toBe(eol);
    expect(pair(tierPriceCents("deep-cleaning", size))).toBe(eol);
    expect(pair(tierPriceCents("regular-cleaning", size))).toBe(regular);
  });

  test("prices are stored as integer GST-inclusive cents", () => {
    expect(PROPERTY_TIERS.map((t) => t.endOfLeaseCents)).toEqual([30000, 37500, 48000, 60000, 80000]);
    for (const t of PROPERTY_TIERS) expect(Number.isInteger(tierPriceCents("regular-cleaning", t.size))).toBe(true);
  });

  test("regular is 75% of end of lease for every tier", () => {
    for (const t of PROPERTY_TIERS) expect(tierPriceCents("regular-cleaning", t.size)).toBe(t.endOfLeaseCents * 0.75);
  });

  test("larger or unsupported properties have no price (quote only)", () => {
    expect(() => getTier("5-bed" as PropertySize)).toThrow(RangeError);
  });
});

test("exGstCents divides by 1.1 and rounds to the cent", () => {
  expect(exGstCents(30000)).toBe(27273);
  expect(exGstCents(22500)).toBe(20455);
  expect(exGstCents(28125)).toBe(25568);
});

describe("carpet steam cleaning", () => {
  test("totals for 1–4 rooms are $140, $140, $210, $240", () => {
    expect([1, 2, 3, 4].map((n) => formatAud(carpetCents(n)))).toEqual(["$140", "$140", "$210", "$240"]);
  });
  test("from 4 rooms every room is $60", () => {
    expect(carpetCents(5)).toBe(30000);
    expect(carpetCents(10)).toBe(60000);
  });
  test("rejects invalid room counts", () => {
    expect(() => carpetCents(0)).toThrow(RangeError);
    expect(() => carpetCents(1.5)).toThrow(RangeError);
  });
});

describe("area-priced services", () => {
  test("pressure washing driveways: $150 at 20 m², $200 at 40 m²", () => {
    expect(formatAud(pressureWashingCents(20, { driveway: true }))).toBe("$150");
    expect(formatAud(pressureWashingCents(40, { driveway: true }))).toBe("$200");
  });
  test("non-driveway pressure washing has no minimum", () => {
    expect(pressureWashingCents(20, { driveway: false })).toBe(10000);
  });
  test("new build is $5/m² of covered area with no driveway minimum", () => {
    expect(newBuildCents(20)).toBe(10000);
    expect(newBuildCents(200)).toBe(100000);
    expect(formatAud(newBuildCents(200))).toBe("$1,000");
  });
  test("rejects non-positive areas", () => {
    expect(() => pressureWashingCents(0, { driveway: true })).toThrow(RangeError);
    expect(() => newBuildCents(-5)).toThrow(RangeError);
  });
  test("rates", () => {
    expect(AREA_RATES).toEqual({ newBuildPerSqmCents: 500, pressureWashingPerSqmCents: 500, drivewayMinimumCents: 15000 });
  });
});

test("cleaning extras (GST included)", () => {
  expect(EXTRAS).toEqual({
    carpetRoom1to3Cents: 7000,
    carpetRoom4PlusCents: 6000,
    carpetMinimumCents: 14000,
    ovenCents: 8000,
    windowCents: 2500,
    slidingDoorCents: 3500,
    windowSillCents: 900,
    rangeTopCents: 5000,
    fridgeSingleDoorCents: 7000,
    fridgeTwoDoorCents: 10000,
    showerScreenCents: 5000,
  });
});

test("starting prices by service; NDIS retired; Airbnb unchanged", () => {
  expect(PRICE_FROM).toEqual({
    "end-of-lease-cleaning": 30000,
    "deep-cleaning": 30000,
    "regular-cleaning": 22500,
    "carpet-steam-cleaning": 14000,
    "airbnb-cleaning": 12100,
    "new-build-cleaning": 500,
    "pressure-washing": 500,
  });
  expect(PRICE_FROM).not.toHaveProperty("ndis-cleaning-services");
  expect(AIRBNB).toEqual({ fromCents: 12100, linenPerBedroomCents: 3000, urgentCents: 5000 });
});

test("formatAud drops .00, keeps cents and groups thousands", () => {
  expect(formatAud(12100)).toBe("$121");
  expect(formatAud(28125)).toBe("$281.25");
  expect(formatAud(900)).toBe("$9");
  expect(formatAud(100000)).toBe("$1,000");
  expect(formatAudCents(30000)).toBe("$300.00");
});
