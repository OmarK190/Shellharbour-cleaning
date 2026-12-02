// Service pages (PRD FR10–FR12). Every price comes from lib/pricing/rates.ts; quote and guarantee
// wording comes from content/policy.ts; End of Lease and Deep share content/checklist.ts.
import { PRICE_TEXT as P, CARPET_RULE, EXTRAS_LIST } from "@/lib/pricing/rates";
import { HOME } from "@/content/home";
import { END_OF_LEASE_CHECKLIST, QUOTE_ONLY_ITEMS } from "@/content/checklist";
import { GUARANTEE } from "@/content/policy";

export type ServiceGroup = "Home" | "End of lease" | "Carpet" | "Specialist" | "Commercial" | "Outdoor";

export type ServiceContent = {
  slug: string;
  name: string;
  group: ServiceGroup;
  title: string; // ≤ 60
  description: string; // ≤ 155
  h1: string;
  intro: string;
  price: string;
  /** True when the page shows published prices, so it carries the quote promise. */
  priced: boolean;
  /** Main call to action: the estimator for tiered services, otherwise a quote enquiry. */
  cta: { href: string; label: string };
  whoFor: string[];
  includes: { name: string; tasks: string[] }[];
  /** Items that are never assumed in the starting price and are quoted specifically. */
  quoteOnly?: string[];
  addOns: string[];
  guarantee: string;
  faqs: { q: string; a: string }[];
};

const extras = (exclude: string[] = []) => EXTRAS_LIST.filter((e) => !exclude.includes(e.name)).map((e) => `${e.name}: ${e.price}`);

/** Already on the End of Lease and Deep checklist, so never charged again on those cleans. */
const ON_EOL_CHECKLIST = ["Two-stage oven cleaning", "Window sill cleaning", "Range top degreasing", "Shower screen soap scum and hard-water mark removal"];

const GST_FAQ = {
  q: "Do prices include GST?",
  a: "Yes. Every Shellharbour Cleaning price includes GST, and each job comes with a tax invoice showing our ABN.",
};
const SCOPE_FAQ = {
  q: "Will the price change on the day?",
  a: "Not for work within the agreed scope. Anything outside that scope is quoted separately and approved by you before we start.",
};

const estimator = (slug: string) => ({ href: `/book-now/?service=${slug}`, label: "See my price" });
const enquiry = (slug: string) => ({ href: `/contact/?service=${slug}`, label: "Ask for a quote" });

export const SERVICES: ServiceContent[] = [
  {
    slug: "end-of-lease-cleaning",
    name: "End of lease cleaning",
    group: "End of lease",
    title: "End of Lease Cleaning Illawarra | From $300",
    description: `End of lease and bond cleaning in Wollongong, Shellharbour, Kiama and Dapto from ${P.eolFrom} for a studio to ${P.eolTop} for 4 bedrooms, GST included.`,
    h1: "End of lease cleaning",
    intro: `Shellharbour Cleaning's end of lease cleaning, also called bond or vacate cleaning, starts from ${P.eolFrom} for a studio and ${P.eolTop} for a four-bedroom home, including GST, for rentals in Wollongong, Shellharbour, Kiama and Dapto. Every end of lease clean carries our conditional bond-clean guarantee.`,
    price: `From ${P.eolFrom} (studio) to ${P.eolTop} (4 bedrooms)`,
    priced: true,
    cta: estimator("end-of-lease-cleaning"),
    whoFor: ["Tenants moving out of a rental", "Landlords preparing a property for new tenants", "Property managers who need a vacate clean booked to a deadline"],
    includes: END_OF_LEASE_CHECKLIST,
    quoteOnly: QUOTE_ONLY_ITEMS,
    addOns: extras(ON_EOL_CHECKLIST),
    guarantee: `${GUARANTEE.endOfLease} ${GUARANTEE.noBondPromise}`,
    faqs: [
      { q: "What does an end of lease clean cost?", a: `From ${P.eolFrom} for a studio, ${P.eol2Bed} for 2 bedrooms and ${P.eolTop} for 4 bedrooms, including GST. Larger homes are quoted individually.` },
      { q: "Is carpet cleaning included?", a: `No. Carpet steam cleaning is an extra: ${CARPET_RULE}.` },
      { q: "Do you guarantee my bond back?", a: `No. ${GUARANTEE.noBondPromise} What we do guarantee is the clean itself, under the conditions on our guarantee page.` },
      GST_FAQ,
      SCOPE_FAQ,
    ],
  },
  {
    slug: "regular-cleaning",
    name: "Regular house cleaning",
    group: "Home",
    title: "Regular House Cleaning Illawarra | From $225",
    description: `Weekly, fortnightly or monthly house cleaning in Wollongong, Shellharbour, Kiama and Dapto from ${P.regularFrom} a visit for a studio, GST included.`,
    h1: "Regular house cleaning",
    intro: `Regular house cleaning from Shellharbour Cleaning starts from ${P.regularFrom} a visit for a studio and ${P.regular3Bed} for a three-bedroom home, including GST, for homes in Wollongong, Shellharbour, Kiama and Dapto, booked weekly, fortnightly or monthly.`,
    price: `From ${P.regularFrom} (studio) to ${P.regularTop} (4 bedrooms)`,
    priced: true,
    cta: estimator("regular-cleaning"),
    whoFor: ["Households who want the same clean every week or fortnight", "Busy families and working couples", "Older residents who want help keeping on top of the home"],
    includes: HOME.rooms,
    addOns: extras(),
    guarantee: `${GUARANTEE.regular} ${GUARANTEE.consumerLaw}`,
    faqs: [
      { q: "How is regular cleaning priced?", a: `By property size, from ${P.regularFrom} a visit for a studio to ${P.regularTop} for 4 bedrooms, GST included. Larger homes are quoted individually.` },
      { q: "Is there a weekly or fortnightly discount?", a: "No frequency discount is published. Every visit is priced by property size." },
      { q: "Is there a re-clean guarantee?", a: `${GUARANTEE.regular} ${GUARANTEE.consumerLaw}` },
      GST_FAQ,
      SCOPE_FAQ,
    ],
  },
  {
    slug: "deep-cleaning",
    name: "Deep cleaning",
    group: "Home",
    title: "Deep Cleaning Illawarra | From $300, Oven Included",
    description: `Deep cleaning in Wollongong, Shellharbour, Kiama and Dapto from ${P.deepFrom}, priced by property size and worked to our full end of lease checklist.`,
    h1: "Deep cleaning",
    intro: `A deep clean from Shellharbour Cleaning starts from ${P.deepFrom} for a studio and ${P.eolTop} for a four-bedroom home, including GST, for homes in Wollongong, Shellharbour, Kiama and Dapto. A deep clean follows the same checklist as our end of lease clean, including inside the oven, cupboards, skirting boards and built-up grime.`,
    price: `From ${P.deepFrom} (studio) to ${P.eolTop} (4 bedrooms)`,
    priced: true,
    cta: estimator("deep-cleaning"),
    whoFor: ["Homes that have not had a professional clean for a while", "Spring cleans and before-visitor cleans", "A first clean before switching to regular visits"],
    includes: END_OF_LEASE_CHECKLIST,
    quoteOnly: QUOTE_ONLY_ITEMS,
    addOns: extras(ON_EOL_CHECKLIST),
    guarantee: GUARANTEE.consumerLaw,
    faqs: [
      { q: "How is a deep clean priced?", a: `By property size, at the same price as an end of lease clean: from ${P.deepFrom} for a studio to ${P.eolTop} for 4 bedrooms.` },
      { q: "Is the oven included?", a: "Yes. Cleaning inside the oven, including racks and door glass, is on the deep clean checklist and is never charged again as an extra." },
      { q: "How is it different from an end of lease clean?", a: "The checklist and price are the same. The bond-clean guarantee applies to end of lease cleans only." },
      GST_FAQ,
      SCOPE_FAQ,
    ],
  },
  {
    slug: "carpet-steam-cleaning",
    name: "Carpet steam cleaning",
    group: "Carpet",
    title: "Carpet Steam Cleaning Illawarra | From $70 a Room",
    description: `Carpet steam cleaning in Wollongong, Shellharbour, Kiama and Dapto: ${P.carpet1to3} a room for 1–3 rooms (${P.carpetMin} minimum), ${P.carpet4Plus} a room from 4 rooms.`,
    h1: "Carpet steam cleaning",
    intro: `Carpet steam cleaning from Shellharbour Cleaning costs ${CARPET_RULE}, including GST, for homes in Wollongong, Shellharbour, Kiama and Dapto. Book it on its own or add it to an end of lease clean so the carpets are done on the same visit as the rest of the property.`,
    price: `${P.carpet1to3} a room for 1–3 rooms (${P.carpetMin} minimum); ${P.carpet4Plus} a room from 4 rooms`,
    priced: true,
    cta: estimator("carpet-steam-cleaning"),
    whoFor: ["Tenants whose lease or condition report calls for clean carpets", "Homes with pets, children or high-traffic hallways", "Owners preparing a home for sale or new tenants"],
    includes: [{ name: "Each carpeted room", tasks: ["Pre-treatment of everyday marks", "Hot-water extraction across the whole carpet", "Edges and corners cleaned", "Drying advice before we leave"] }],
    quoteOnly: ["Heavy carpet stains or pet accidents (assessed and quoted before treatment)"],
    addOns: ["End of lease cleaning", "Deep cleaning"],
    guarantee: GUARANTEE.consumerLaw,
    faqs: [
      { q: "How much does carpet cleaning cost?", a: `${CARPET_RULE}, GST included. One or two rooms cost ${P.carpetMin}, three rooms ${P.carpet3Rooms} and four rooms ${P.carpet4Rooms}.` },
      { q: "How long does carpet take to dry?", a: "Usually a few hours, depending on airflow, humidity and carpet type." },
      GST_FAQ,
      SCOPE_FAQ,
    ],
  },
  {
    slug: "new-build-cleaning",
    name: "New build cleaning for developers",
    group: "Commercial",
    title: "New Build Cleaning for Developers | $5 per m²",
    description: `New build cleaning for developers in Wollongong, Shellharbour, Kiama and Dapto at ${P.perSqm} per m² of covered area, windows and pressure washing included.`,
    h1: "New build cleaning for developers",
    intro: `Shellharbour Cleaning cleans new builds for developers and builders in Wollongong, Shellharbour, Kiama and Dapto at ${P.perSqm} per square metre of covered building area, including GST. The price includes window cleaning and pressure washing at the front, back and sides of the building.`,
    price: `${P.perSqm} per m² of covered building area`,
    priced: true,
    cta: enquiry("new-build-cleaning"),
    whoFor: ["Developers handing over new homes, townhouses or units", "Builders preparing a property for final inspection or sale", "Owners moving into a newly completed home"],
    includes: [
      {
        name: "Included in the price",
        tasks: ["Window cleaning", "Pressure washing at the front, back and sides", "Builders' dust removed across the covered building area", "Final scope confirmed in your written quote"],
      },
    ],
    addOns: ["Carpet steam cleaning"],
    guarantee: GUARANTEE.consumerLaw,
    faqs: [
      { q: "How is new build cleaning priced?", a: `At ${P.perSqm} per square metre of covered building area, GST included. A 200 m² building is ${P.newBuild200}.` },
      { q: "Is pressure washing included?", a: `Yes. Pressure washing at the front, back and sides is included, and the ${P.drivewayMin} driveway minimum for standalone pressure washing does not apply to it.` },
      { q: "Are windows included?", a: "Yes. Window cleaning is included in the new build price." },
      GST_FAQ,
      SCOPE_FAQ,
    ],
  },
  {
    slug: "pressure-washing",
    name: "Pressure washing",
    group: "Outdoor",
    title: "Pressure Washing Illawarra | $5 per m², GST Included",
    description: `Pressure washing in Wollongong, Shellharbour, Kiama and Dapto at ${P.perSqm} per m², GST included, with a ${P.drivewayMin} minimum for driveways.`,
    h1: "Pressure washing",
    intro: `Pressure washing from Shellharbour Cleaning costs ${P.perSqm} per square metre, including GST, for homes and businesses in Wollongong, Shellharbour, Kiama and Dapto. Driveways carry a ${P.drivewayMin} minimum, so a 20 m² driveway is ${P.driveway20} and a 40 m² driveway is ${P.driveway40}.`,
    price: `${P.perSqm} per m²; ${P.drivewayMin} minimum for driveways`,
    priced: true,
    cta: enquiry("pressure-washing"),
    whoFor: ["Households with a stained or slippery driveway", "Owners preparing a home for sale or new tenants", "Businesses with a shopfront or car park entry"],
    includes: [{ name: "Each job", tasks: ["Area measured and priced per square metre", "Hard outdoor surfaces pressure washed", "Final scope confirmed in your written quote"] }],
    quoteOnly: ["Heavy oil stains (quoted specifically)"],
    addOns: ["Window cleaning", "End of lease cleaning"],
    guarantee: GUARANTEE.consumerLaw,
    faqs: [
      { q: "How much does pressure washing cost?", a: `${P.perSqm} per square metre, GST included, with a ${P.drivewayMin} minimum for driveways.` },
      { q: "What does a driveway cost?", a: `A 20 m² driveway is ${P.driveway20} (the minimum) and a 40 m² driveway is ${P.driveway40}.` },
      GST_FAQ,
      SCOPE_FAQ,
    ],
  },
  {
    slug: "airbnb-cleaning",
    name: "Airbnb and holiday-let cleaning",
    group: "Specialist",
    title: "Airbnb Cleaning Kiama & Illawarra | From $121",
    description: `Airbnb and holiday-let turnovers in Kiama, Shellharbour, Wollongong and Dapto from ${P.airbnbFrom}, linen $30 a bedroom, urgent slots outside 9 am–9 pm for $50 extra.`,
    h1: "Airbnb and holiday-let cleaning",
    intro: `Shellharbour Cleaning turns over Airbnb and holiday lets in Kiama, Shellharbour, Wollongong and Dapto from ${P.airbnbFrom} including GST. Linen is changed for $30 a bedroom, and an urgent turnover outside 9 am to 9 pm is $50 extra, so hosts know the cost of each changeover before guests arrive.`,
    price: `From ${P.airbnbFrom}; linen $30 per bedroom; urgent +$50`,
    priced: true,
    cta: estimator("airbnb-cleaning"),
    whoFor: ["Airbnb and Stayz hosts", "Holiday-let managers in Kiama, Gerringong and Shellharbour Village", "Owners who let their home between personal stays"],
    includes: HOME.rooms,
    addOns: ["Linen change, $30 per bedroom", "Urgent slot outside 9 am–9 pm, $50", ...extras()],
    guarantee: GUARANTEE.consumerLaw,
    faqs: [
      { q: "How much is an Airbnb turnover?", a: `From ${P.airbnbFrom}, GST included, plus $30 a bedroom if we change the linen.` },
      { q: "Can you clean outside business hours?", a: "Yes. An urgent turnover outside 9 am to 9 pm is $50 extra." },
      GST_FAQ,
      SCOPE_FAQ,
    ],
  },
  {
    slug: "office-cleaning",
    name: "Office cleaning",
    group: "Commercial",
    title: "Office Cleaning Wollongong & Illawarra | Quoted Per Site",
    description: "Scheduled office and shopfront cleaning in Wollongong, Shellharbour, Kiama and Dapto, quoted per site after we see the space. GST invoice with every clean.",
    h1: "Office cleaning",
    intro: "Shellharbour Cleaning provides scheduled cleaning for small offices and shopfronts in Wollongong, Shellharbour, Kiama and Dapto. Office cleaning is quoted per site after we see the space, because floor area, kitchens, bathrooms and visit frequency vary between businesses, and every clean comes with a GST tax invoice.",
    price: "Quoted per site",
    priced: false,
    cta: estimator("office-cleaning"),
    whoFor: ["Small offices and professional practices", "Shopfronts and studios", "Businesses that want cleaning before or after hours"],
    includes: [{ name: "Typical office clean", tasks: ["Desks and shared surfaces wiped", "Kitchen and breakout area cleaned", "Bathrooms cleaned and restocked", "Bins emptied", "Floors vacuumed and mopped"] }],
    addOns: ["Window cleaning", "Carpet steam cleaning"],
    guarantee: GUARANTEE.consumerLaw,
    faqs: [
      { q: "How is office cleaning priced?", a: "Per site, after we see the space and agree the task list and how often you want cleaning." },
      { q: "Can you clean after hours?", a: "Yes, bookings run 9 am to 9 pm, 7 days, and other times can be arranged." },
      GST_FAQ,
      SCOPE_FAQ,
    ],
  },
];

export function getService(slug: string): ServiceContent {
  const s = SERVICES.find((x) => x.slug === slug);
  if (!s) throw new Error(`Unknown service: ${slug}`);
  return s;
}
