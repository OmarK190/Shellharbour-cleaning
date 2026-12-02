// One checklist for End of Lease and Deep cleaning, built from the existing Shellharbour Cleaning
// end of lease checklist. Everything listed is included in the End of Lease / Deep price and is
// never charged again as an extra. Items that need their own quote are listed separately.

export type ChecklistRoom = { name: string; tasks: string[] };

export const END_OF_LEASE_CHECKLIST: ChecklistRoom[] = [
  {
    name: "Kitchen",
    tasks: [
      "Benchtops, splashback and cupboard fronts wiped",
      "Inside cupboards and drawers wiped out",
      "Stovetop, range hood and filters degreased",
      "Oven cleaned inside, including racks and door glass",
      "Microwave cleaned inside and out",
      "Sink, tapware and dishwasher exterior cleaned",
      "Floor vacuumed and mopped, including under appliances that can be moved",
    ],
  },
  {
    name: "Bathrooms and toilets",
    tasks: [
      "Shower screen, tiles and grout scrubbed",
      "Soap scum and water marks removed",
      "Bath, basin, vanity and mirror cleaned",
      "Toilet cleaned inside, outside and behind the base",
      "Exhaust fan cover dusted",
      "Floor mopped",
    ],
  },
  {
    name: "Bedrooms and living areas",
    tasks: [
      "Built-in wardrobes wiped inside and out",
      "Surfaces and shelves dusted",
      "Skirting boards, door frames and doors wiped",
      "Light switches and power points wiped",
      "Window sills and tracks cleaned",
      "Light marks spot-cleaned from walls",
      "Carpets vacuumed; hard floors mopped",
    ],
  },
  {
    name: "Laundry, hallways and outdoor areas",
    tasks: [
      "Laundry tub, taps and cupboards cleaned",
      "Washer and dryer exteriors wiped",
      "Hallway floors and skirting boards cleaned",
      "Balcony or patio swept",
      "Cobwebs removed from ceilings and corners",
    ],
  },
];

/** Work that is never assumed in the starting price: quoted specifically before we start. */
export const QUOTE_ONLY_ITEMS: string[] = [
  "Heavy oil stains or heavy garage cleaning (quoted specifically)",
  "Wall marks beyond light spot-cleaning (quoted specifically)",
  "Heavy carpet stains or pet accidents (assessed and quoted before treatment)",
  "Properties larger than 4 bedrooms, or with extra living areas or bathrooms (quoted specifically)",
];
