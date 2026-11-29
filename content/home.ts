// Homepage copy (PRD Story 1.6). Every figure comes from lib/pricing/rates.ts.
// Rules: answer first, published facts only, starting prices only (final quote confirmed after verifying the
// property), no unverified safety or insurance claims (LB8 open).
import { PRICE_FROM, PRICE_UNIT, PRICE_TEXT as P, CARPET_RULE } from "@/lib/pricing/rates";

export type HomeService = { slug: string; name: string; fromCents: number | null; unit?: string; href: string; line: string };
export type Review = { text: string; firstName: string; suburb: string; service: string; date: string; source: string };
export type Cleaner = { firstName: string; years: number; hubs: string[]; photoId: string };

const service = (slug: string, name: string, line: string, unit?: string): HomeService => ({
  slug,
  name,
  fromCents: PRICE_FROM[slug] ?? null,
  unit: unit ?? PRICE_UNIT[slug],
  href: `/services/${slug}/`,
  line,
});

export const HOME = {
  h1: "House cleaning in Shellharbour, Kiama, Dapto and Wollongong",

  intro: `Shellharbour Cleaning cleans homes, rentals, new builds and small offices across Shellharbour, Kiama, Dapto and Wollongong. Regular cleaning starts from ${P.regularFrom} a visit and end of lease cleaning from ${P.eolFrom}, including GST, priced by property size. You see a starting price before we ask for your name, and end of lease cleans carry our conditional bond-clean guarantee with a free re-clean of missed checklist items.`,

  trust: [
    "Starting prices published, GST included",
    "Bond-clean guarantee on end of lease cleans",
    "No extra charges for work within the agreed scope",
    "Bookings 9:00 AM–9:00 PM, 7 days",
  ],

  services: [
    service(
      "end-of-lease-cleaning",
      "End of lease cleaning",
      `From ${P.eolFrom} for a studio to ${P.eolTop} for 4 bedrooms, worked to the checklist agents use at the outgoing inspection, with a conditional bond-clean guarantee.`,
    ),
    service(
      "regular-cleaning",
      "Regular house cleaning",
      `Weekly, fortnightly or monthly visits from ${P.regularFrom} for a studio. A 3-bedroom home starts from ${P.regular3Bed} a visit.`,
    ),
    service(
      "deep-cleaning",
      "Deep cleaning",
      `From ${P.deepFrom}, priced by property size and worked to our full end of lease checklist, inside the oven included.`,
    ),
    service(
      "carpet-steam-cleaning",
      "Carpet steam cleaning",
      `Hot-water extraction at ${CARPET_RULE}.`,
    ),
    service(
      "new-build-cleaning",
      "New build cleaning for developers",
      `${P.perSqm} per m² of covered building area, with window cleaning and pressure washing at the front, back and sides included.`,
    ),
    service(
      "pressure-washing",
      "Pressure washing",
      `${P.perSqm} per m² for driveways, paths and patios, with a ${P.drivewayMin} minimum for driveways.`,
    ),
    service(
      "airbnb-cleaning",
      "Airbnb and holiday-let cleaning",
      `Turnovers from ${P.airbnbFrom}, linen changed for $30 a bedroom, and an urgent slot outside 9 am–9 pm for $50 extra.`,
    ),
    service(
      "office-cleaning",
      "Office cleaning",
      "Scheduled cleans for small offices and shopfronts, quoted per site after we see the space.",
    ),
  ],

  steps: [
    {
      title: "See a starting price",
      text: "Pick the service and property size. A starting price appears straight away, with GST included and nothing added for travel or call-outs.",
    },
    {
      title: "Ask for your quote",
      text: "Contact us with a short description and photos of the property. We confirm the final quote and scope once we verify its actual size and condition.",
    },
    {
      title: "Check the result",
      text: "Walk through when we finish. For end of lease cleans, send photos of any missed checklist item within 24 hours and we re-clean those areas.",
    },
  ] as const,

  rooms: [
    {
      name: "Kitchen",
      tasks: [
        "Benchtops, splashback and cupboard fronts wiped",
        "Stovetop and range hood exterior degreased",
        "Sink and tapware cleaned and polished",
        "Microwave cleaned inside and out",
        "Floors vacuumed and mopped",
      ],
    },
    {
      name: "Bathrooms",
      tasks: [
        "Shower screen, tiles and grout lines scrubbed",
        "Toilet cleaned inside, outside and behind the base",
        "Vanity, basin and mirror cleaned",
        "Exhaust fan cover dusted",
        "Floors mopped",
      ],
    },
    {
      name: "Bedrooms and living areas",
      tasks: [
        "Surfaces and shelves dusted",
        "Mirrors and glass tables cleaned",
        "Skirting boards and door frames wiped",
        "Beds made with your linen on request",
        "Carpets vacuumed, hard floors mopped",
      ],
    },
    {
      name: "Laundry and entry",
      tasks: ["Tub and taps cleaned", "Washer and dryer exteriors wiped", "Light switches and door handles wiped", "Entry and hallway floors vacuumed and mopped"],
    },
  ],

  notIncluded:
    "A regular clean does not cover rubbish removal beyond your bins, pest control, repairs or gardening. Oven, fridge, window, sliding door and shower screen cleaning and carpet steam cleaning are extras with their own published prices, charged only when they sit outside the agreed scope. We never charge twice for work already in your quote, and anything extra is quoted and approved by you before we start.",

  areas: [
    {
      name: "Shellharbour",
      href: "/locations/shellharbour/",
      text: "Shellharbour City, including Shell Cove, Albion Park, Oak Flats, Warilla, Flinders, Barrack Heights, Lake Illawarra and Windang.",
    },
    {
      name: "Kiama",
      href: "/locations/kiama/",
      text: "Kiama Municipality, including Kiama Downs, Minnamurra, Jamberoo, Gerringong and Gerroa, plus holiday-let turnovers between guests.",
    },
    {
      name: "Dapto",
      href: "/locations/dapto/",
      text: "The 2530 district: Dapto, Horsley, Kanahooka, Koonawarra, Brownsville, Penrose, Haywards Bay and the newer West Dapto estates.",
    },
    {
      name: "Wollongong",
      href: "/locations/wollongong/",
      text: "Wollongong city and suburbs from Thirroul and Corrimal through Figtree and Unanderra to Warrawong and Port Kembla.",
    },
  ],

  guarantee:
    "End of lease cleans carry our bond-clean guarantee. If an item on the end of lease checklist was missed, send photos within 24 hours of the clean. We reply within 48 hours and re-clean those areas at no cost, and if you are still unhappy after the re-clean, we refund the clean in full within 15 days. We cannot promise the return of your bond, and regular house cleaning has no re-clean guarantee.",

  faqs: [
    {
      q: "How much does house cleaning cost in Shellharbour and Wollongong?",
      a: `Regular house cleaning starts from ${P.regularFrom} a visit for a studio and ${P.regular3Bed} for 3 bedrooms, including GST. Deep cleans start from ${P.deepFrom}. Larger homes are quoted individually.`,
    },
    {
      q: "How much is an end of lease clean?",
      a: `End of lease cleaning starts from ${P.eolFrom} for a studio and ${P.eolTop} for 4 bedrooms, including GST. Carpet steam cleaning and other extras outside the checklist are quoted at the published prices.`,
    },
    {
      q: "Which suburbs do you clean?",
      a: "We clean Shellharbour City, Kiama Municipality, the Dapto district and Wollongong. Check your suburb on the locations page.",
    },
    {
      q: "What happens if something is missed?",
      a: "For end of lease cleans, send us photos within 24 hours of the clean. We reply within 48 hours and re-clean missed checklist items free, and if you are still unhappy after the re-clean, you get a full refund within 15 days. Regular house cleaning has no re-clean guarantee.",
    },
    {
      q: "When do I pay?",
      a: "You can pay upfront or after the clean, once your final quote is confirmed. The price estimator does not take payments, and seeing a price needs no card.",
    },
    {
      q: "Can I cancel or reschedule?",
      a: "Yes. Changes made more than 24 hours before the start time are free. Cancelling within 24 hours of the start incurs a 50% fee. If we have to cancel, you pay nothing and we rebook you first.",
    },
    {
      q: "Do prices include GST?",
      a: "Yes, every price on this site includes GST. Each job comes with a tax invoice showing our ABN.",
    },
    {
      q: "Is there a call-out or travel fee?",
      a: "No. There is no call-out fee, no booking fee and no travel loading anywhere in the four areas we serve.",
    },
  ],

  finalCta: "See a starting price in a few taps, then ask us for your confirmed quote. No name or card needed to see a price.",

  reviews: [] as Review[],
  cleaners: [] as Cleaner[],
};
