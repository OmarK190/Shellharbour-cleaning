// Guides: checklist (6.1), city price guides (6.2), comparisons (6.3), X-vs-Y, glossary, statistics (6.6).
// Every price comes from lib/pricing/rates.ts; marketplace figures are cited with source.
import { PROPERTY_TIERS, PRICE_TEXT as P, CARPET_RULE, tierPriceCents, formatAud } from "@/lib/pricing/rates";
import { END_OF_LEASE_CHECKLIST, QUOTE_ONLY_ITEMS } from "@/content/checklist";
import type { PageType } from "@/lib/seo/registry";

const reg = P.regularFrom; // regular, studio
const reg3 = P.regular3Bed; // regular, 3 bedrooms
const eol = `${P.eolFrom}–${P.eolTop}`;
const deep = P.deepFrom;
const carpet = CARPET_RULE;
const YEAR = "2026";
const UPDATED = "2026-11-30";

export type GuideSection = {
  heading: string;
  paragraphs?: string[];
  list?: string[];
  table?: { caption: string; head: string[]; rows: string[][] };
};

export type Guide = {
  slug: string; // root-level path segment
  title: string;
  description: string;
  h1: string;
  primaryKeyword: string;
  pageType: PageType;
  updated: string;
  answer: string;
  tldr?: [string, string, string];
  sections: GuideSection[];
  faqs: { q: string; a: string }[];
  sources?: { label: string; url: string }[];
  callAPro: { text: string; href: string; label: string };
};

const AIRTASKER = { label: "Airtasker — Illawarra cleaning listings", url: "https://www.airtasker.com/cleaning/wollongong-nsw" };
const QUOTEYARD = { label: "The Quote Yard — South Coast cleaning guide", url: "https://www.thequoteyard.com.au/services/hire-cleaner-south-coast-nsw" };
const FAIRTRADING = { label: "NSW Fair Trading — renting", url: "https://www.fairtrading.nsw.gov.au/housing-and-property/renting" };

const sizeRows = () =>
  PROPERTY_TIERS.map((t) => [t.label, formatAud(tierPriceCents("regular-cleaning", t.size)), formatAud(tierPriceCents("end-of-lease-cleaning", t.size))]);

function priceGuide(city: "Wollongong" | "Shellharbour" | "Kiama", market: string, local: string, extra?: GuideSection): Guide {
  const slug = `house-cleaning-prices-${city.toLowerCase()}`;
  return {
    slug,
    title: `House Cleaning Prices ${city} ${YEAR} | Price Guide`,
    description: `What a cleaner costs in ${city} in ${YEAR}: regular cleans from ${reg}, end of lease ${eol} by property size, compared with local marketplace prices.`,
    h1: `House cleaning prices in ${city} (${YEAR})`,
    primaryKeyword: `house cleaning prices ${city.toLowerCase()}`,
    pageType: "guide",
    updated: UPDATED,
    answer: `A regular house clean in ${city} starts from ${reg} for a studio and ${reg3} for three bedrooms with Shellharbour Cleaning, including GST. Deep and end of lease cleaning start from ${deep} for a studio to ${P.eolTop} for four bedrooms, and the final quote is confirmed once we verify the property.`,
    tldr: [`Shellharbour Cleaning: regular cleans from ${reg} (studio) and ${reg3} (3 bedrooms) in ${city}.`, market, "Property size, condition and extras drive the price."],
    sections: [
      {
        heading: `How much does a cleaner cost in ${city} by home size?`,
        paragraphs: [`Shellharbour Cleaning prices whole-home cleans in ${city} by property size, from a studio to four bedrooms. Deep and end of lease cleans in ${city} share one checklist and one price, and a regular clean costs 75% of that price for the same home. Larger homes in ${city} are quoted individually.`],
        table: { caption: `Shellharbour Cleaning starting prices in ${city}, GST included`, head: ["Property", "Regular clean", "Deep or end of lease clean"], rows: sizeRows() },
      },
      { heading: `How do ${city} cleaning prices compare?`, paragraphs: [market + " " + local] },
      {
        heading: `What does end of lease cleaning cost in ${city}?`,
        paragraphs: [`End of lease cleaning in ${city} with Shellharbour Cleaning costs ${eol}, including GST, set by property size, with carpet steam cleaning added at ${carpet}. End of lease cleans in ${city} carry a conditional bond-clean guarantee: missed checklist items reported with photos within 24 hours of the clean are re-cleaned free.`],
      },
      {
        heading: `How can you save on cleaning in ${city}?`,
        list: ["Send clear photos so your first quote matches the property", "Clear benches and floors before the cleaner arrives", "Add only the extras you need, such as inside the fridge", `Book end of lease cleaning after furniture is removed`],
      },
      ...(extra ? [extra] : []),
    ],
    faqs: [
      { q: `Is there a travel fee in ${city}?`, a: `No. Shellharbour Cleaning charges no travel loading or call-out fee in ${city}.` },
      { q: "Do prices include GST?", a: "Yes. Every Shellharbour Cleaning price includes GST." },
      { q: "What is the lowest price?", a: `A regular clean of a studio starts from ${reg}.` },
      { q: "Is there a weekly discount?", a: "No frequency discount is published; regular visits are priced by property size." },
    ],
    sources: [AIRTASKER, QUOTEYARD],
    callAPro: { text: `See your ${city} starting price in a few taps.`, href: "/services/regular-cleaning/", label: "Regular house cleaning" },
  };
}

export const GUIDES: Guide[] = [
  {
    slug: "end-of-lease-cleaning-checklist",
    title: "End of Lease Cleaning Checklist NSW | Room by Room",
    description: "The room-by-room end of lease and bond cleaning checklist Shellharbour Cleaning works to in Wollongong, Shellharbour, Kiama and Dapto. Print it or book us.",
    h1: "End of lease cleaning checklist (NSW)",
    primaryKeyword: "end of lease cleaning checklist",
    pageType: "checklist",
    updated: UPDATED,
    answer: `An end of lease clean covers every room: kitchen benches, cupboards, stovetop, range hood and oven; bathroom showers, tiles, toilets and vanities; bedroom and living area surfaces, skirting boards and floors; and the laundry and hallways. Shellharbour Cleaning works to this checklist for end of lease and deep cleans from ${eol}.`,
    tldr: ["Clean every room to its move-in condition, apart from fair wear and tear.", "Kitchens and bathrooms take the most time and are checked most closely.", `Shellharbour Cleaning uses this one checklist for end of lease and deep cleans, from ${P.eolFrom}.`],
    sections: [
      ...END_OF_LEASE_CHECKLIST.map((room) => ({ heading: room.name, list: room.tasks })),
      { heading: "Quoted specifically", paragraphs: ["Everything above is included in the end of lease and deep cleaning price and is never charged again as an extra. These items are not assumed in the starting price and are quoted before we start:"], list: QUOTE_ONLY_ITEMS },
      { heading: "What do NSW tenants need to know?", paragraphs: ["NSW Fair Trading explains that a tenant must leave a rental property in the same condition as at the start of the tenancy, apart from fair wear and tear, so tenants in Wollongong, Shellharbour, Kiama and Dapto should compare the clean against the move-in condition report rather than aiming for a brand-new finish."] },
    ],
    faqs: [
      { q: "Does an end of lease clean include carpet cleaning?", a: `No. Carpet steam cleaning is an extra at ${carpet}, if your lease or condition report needs it.` },
      { q: "Does it include walls?", a: "Light marks are spot-cleaned. Repainting or repairing walls is not cleaning." },
      { q: "What does it cost?", a: `With Shellharbour Cleaning, from ${P.eolFrom} for a studio to ${P.eolTop} for 4 bedrooms, GST included.` },
      { q: "What if the agent finds something?", a: "Send photos of missed checklist items within 24 hours of the clean and Shellharbour Cleaning re-cleans those areas free, under the bond-clean guarantee conditions." },
    ],
    sources: [FAIRTRADING],
    callAPro: { text: `Skip the checklist: Shellharbour Cleaning does it from ${P.eolFrom}, with a conditional bond-clean guarantee.`, href: "/services/end-of-lease-cleaning/", label: "End of lease cleaning" },
  },
  priceGuide(
    "Wollongong",
    "Airtasker's Wollongong page shows a typical cleaner cost of about $120 to $290, with a median of $180.",
    "Marketplace prices depend on what each job poster asks for, so Shellharbour Cleaning publishes starting prices by property size and a written checklist that Wollongong households can compare like for like.",
    { heading: "Do prices differ in Dapto?", paragraphs: ["Dapto and the 2530 district, including Horsley, Kanahooka and the West Dapto estates, pay the same Shellharbour Cleaning starting prices as Wollongong, with no travel loading."] },
  ),
  priceGuide(
    "Shellharbour",
    "Airtasker's Shellharbour page shows a typical cleaner cost of about $210 to $300, and Shell Cove about $200 to $366 with a median of $275.",
    "Those marketplace ranges cover very different job sizes, so Shellharbour Cleaning's starting prices by property size give Shell Cove, Albion Park and Warilla households a figure to plan with.",
  ),
  priceGuide(
    "Kiama",
    "Airtasker's Kiama page shows a typical cleaner cost of about $150 to $376.",
    `Kiama has many holiday lets, so Shellharbour Cleaning also publishes Airbnb turnover prices: from ${P.airbnbFrom}, linen $30 a bedroom, and $50 extra for urgent slots outside 9 am to 9 pm.`,
  ),
  {
    slug: "best-cleaning-company-wollongong",
    title: "Best Cleaning Company Wollongong | How to Choose",
    description: "How to choose a cleaning company in Wollongong: marketplace vs franchise vs local business, what to compare, and where Shellharbour Cleaning fits.",
    h1: "How to choose the best cleaning company in Wollongong",
    primaryKeyword: "best cleaning company wollongong",
    pageType: "comparison",
    updated: UPDATED,
    answer: "The best cleaning company in Wollongong for you publishes its prices, writes down what each clean includes, explains its guarantee clearly, and serves your suburb without travel fees. Compare marketplaces, franchises and local businesses on those four points before you book.",
    tldr: ["Compare published price, written checklist, guarantee and coverage.", "Marketplaces offer choice; franchises offer a brand; local businesses offer consistency.", "Shellharbour Cleaning publishes all four: price, checklist, guarantee and areas."],
    sections: [
      {
        heading: "What should you compare?",
        table: {
          caption: "Comparing cleaning options in Wollongong",
          head: ["Criterion", "Marketplace (e.g. Airtasker)", "National franchise", "Local business (e.g. Shellharbour Cleaning)"],
          rows: [
            ["Price", "Set per job by each tasker", "Quoted per franchisee", `Published starting prices: regular from ${reg}, end of lease ${eol}`],
            ["What's included", "Agreed per job", "Varies by franchisee", "Written checklist per service"],
            ["Guarantee", "Platform terms", "Brand guarantee, varies", "Bond-clean guarantee on end of lease cleans; none on regular cleans"],
            ["Same cleaner", "Not guaranteed", "Often the franchisee", "Can be requested in booking notes"],
          ],
        },
      },
      { heading: "Where does Shellharbour Cleaning fit?", paragraphs: ["Shellharbour Cleaning is a local Illawarra business that suits Wollongong households who want a published price and a written checklist before booking. It is newer than the national franchises and has fewer reviews so far, so households who want a long review history may prefer to start with a one-off clean and judge the result."] },
    ],
    faqs: [
      { q: "Is a marketplace cheaper?", a: "Sometimes per job, but scope varies; compare against a fixed checklist." },
      { q: "What guarantee should I expect?", a: "A written re-clean window, a response time and a refund path." },
      { q: "Should cleaners be insured?", a: "Ask any provider for their insurance details before booking." },
      { q: "Do I need the same cleaner?", a: "Consistency helps; ask whether you can request the same person." },
    ],
    sources: [AIRTASKER],
    callAPro: { text: `Compare us: regular cleans from ${reg}, end of lease ${eol}.`, href: "/pricing/", label: "Shellharbour Cleaning prices" },
  },
  {
    slug: "best-cleaning-company-shellharbour",
    title: "Best Cleaning Company Shellharbour | How to Choose",
    description: "How to choose a cleaner in Shellharbour, Shell Cove and Albion Park: what to compare, questions to ask, and where Shellharbour Cleaning fits.",
    h1: "How to choose a cleaning company in Shellharbour",
    primaryKeyword: "best cleaning company shellharbour",
    pageType: "comparison",
    updated: UPDATED,
    answer: "To choose a cleaning company in Shellharbour, check four things: a published price, a written checklist for the service, a guarantee with clear conditions and time limits, and coverage of your suburb, such as Shell Cove, Albion Park, Oak Flats or Warilla, without travel fees.",
    sections: [
      { heading: "Which questions should you ask a Shellharbour cleaner?", list: ["What is the total price, including GST?", "What does the checklist include, room by room?", "What happens if something is missed?", "Is there a call-out or travel fee for my suburb?", "How do I pay, and when?"] },
      { heading: "How does Shellharbour Cleaning answer them?", paragraphs: [`Shellharbour Cleaning answers each of those questions on its website before you book: regular cleaning starts from ${reg} including GST, every service has a written checklist, end of lease cleans carry a conditional bond-clean guarantee, there is no travel fee anywhere in Shellharbour City, and you can pay upfront or after the clean.`] },
    ],
    faqs: [
      { q: "Do you cover Shell Cove and Albion Park?", a: "Yes, and all of Shellharbour City, at the same prices." },
      { q: "What does a regular clean cost?", a: `From ${reg} for a studio and ${reg3} for 3 bedrooms, GST included.` },
      { q: "Can I pay after the clean?", a: "Yes." },
      { q: "Is there a guarantee?", a: "End of lease cleans carry a conditional bond-clean guarantee. Regular house cleaning has no re-clean guarantee." },
    ],
    callAPro: { text: "See your Shellharbour starting price in a few taps.", href: "/locations/shellharbour/", label: "Cleaners in Shellharbour" },
  },
  {
    slug: "end-of-lease-vs-deep-cleaning",
    title: "End of Lease vs Deep Cleaning | What's the Difference?",
    description: `End of lease and deep cleaning share one checklist and one price, ${eol}. The difference is the guarantee and when you need each one.`,
    h1: "End of lease cleaning vs deep cleaning",
    primaryKeyword: "end of lease vs deep cleaning",
    pageType: "comparison",
    updated: UPDATED,
    answer: `End of lease cleaning prepares an empty rental for the final inspection, and a deep clean refreshes a home you are staying in. With Shellharbour Cleaning both use the same checklist and cost ${eol} by property size. Only the end of lease clean carries the conditional bond-clean guarantee.`,
    tldr: ["End of lease: moving out of a rental, inspection standard.", "Deep clean: a home you are staying in, built-up grime, oven included.", "Same checklist, same price by property size; the guarantee applies to end of lease only."],
    sections: [
      {
        heading: "How do they compare?",
        table: {
          caption: "End of lease vs deep cleaning with Shellharbour Cleaning",
          head: ["", "End of lease cleaning", "Deep cleaning"],
          rows: [
            ["Best for", "Moving out of a rental", "A home you are staying in"],
            ["Price", `${eol} by property size`, `${eol} by property size`],
            ["Checklist", "Shared end of lease checklist", "Shared end of lease checklist"],
            ["Inside oven and cupboards", "Included", "Included"],
            ["Guarantee", "Conditional bond-clean guarantee", "No bond-clean guarantee"],
          ],
        },
      },
    ],
    faqs: [
      { q: "Can a deep clean replace an end of lease clean?", a: "Not for a bond: the end of lease checklist is written for an empty property and inspection." },
      { q: "Which is more expensive?", a: "Neither: both cost the same for the same property size." },
      { q: "Is carpet cleaning included in either?", a: `No. Carpet steam cleaning is an extra at ${carpet}.` },
      { q: "Can I book both?", a: "Yes, for example a deep clean before moving in and an end of lease clean when moving out." },
    ],
    callAPro: { text: "Not sure which you need? Both have published prices.", href: "/pricing/", label: "Compare prices" },
  },
  {
    slug: "local-cleaner-vs-marketplace",
    title: "Local Cleaner vs Marketplace | Illawarra Guide",
    description: "Booking a local cleaning business or a marketplace tasker in the Illawarra: price, scope, guarantee and consistency compared.",
    h1: "Local cleaning business vs marketplace cleaner",
    primaryKeyword: "local cleaner vs marketplace",
    pageType: "comparison",
    updated: UPDATED,
    answer: "A marketplace lets you compare many individual cleaners on one job post, while a local cleaning business such as Shellharbour Cleaning publishes starting prices, a written checklist and clear guarantee conditions. Choose a marketplace for one-off odd jobs and a local business when you want a predictable result.",
    sections: [
      {
        heading: "How do they compare in the Illawarra?",
        table: {
          caption: "Local business vs marketplace",
          head: ["", "Marketplace", "Local business"],
          rows: [
            ["Price", "Varies per tasker (Illawarra listings about $120–$376)", `Published starting prices (regular from ${reg})`],
            ["Scope", "Written per job post", "Fixed checklist per service"],
            ["Guarantee", "Platform terms", "Business guarantee"],
            ["Invoice with ABN", "Depends on tasker", "Every booking"],
          ],
        },
      },
    ],
    faqs: [
      { q: "Is a marketplace cheaper?", a: "Sometimes, but compare the scope behind the price." },
      { q: "Do local businesses charge travel?", a: "Shellharbour Cleaning does not, in any area it serves." },
      { q: "Can I get a tax invoice?", a: "Yes, every Shellharbour Cleaning booking includes one." },
      { q: "Which is better for end of lease?", a: "A business with a written checklist and clear bond-clean guarantee conditions." },
    ],
    sources: [AIRTASKER],
    callAPro: { text: "See a starting price before you ask for a quote.", href: "/book-now/", label: "See my price" },
  },
  {
    slug: "regular-vs-one-off-cleaning",
    title: "Regular vs One-Off Cleaning | Which Suits You?",
    description: `Regular cleaning keeps a home on track from ${reg} a visit; a one-off deep clean from ${deep} resets it. How Illawarra households choose.`,
    h1: "Regular cleaning vs one-off cleaning",
    primaryKeyword: "regular vs one-off cleaning",
    pageType: "comparison",
    updated: UPDATED,
    answer: `Regular cleaning keeps a home tidy on a weekly, fortnightly or monthly schedule from ${reg} a visit with Shellharbour Cleaning, while a one-off clean handles a single occasion. If the home has not been cleaned for a while, start with a deep clean from ${deep} and then switch to regular visits.`,
    sections: [
      {
        heading: "Which should you book?",
        table: {
          caption: "Regular vs one-off cleaning",
          head: ["", "Regular", "One-off"],
          rows: [
            ["Schedule", "Weekly, fortnightly or monthly", "Single visit"],
            ["Price", `From ${reg} (studio) to ${P.regularTop} (4 bedrooms)`, `Deep clean from ${deep} (studio) to ${P.eolTop} (4 bedrooms)`],
            ["Best for", "Keeping on top of the home", "Visitors, events, a reset"],
          ],
        },
      },
    ],
    faqs: [
      { q: "Is regular cleaning cheaper per visit?", a: "Yes. A regular clean is 75% of the deep clean price for the same property size." },
      { q: "Can I switch from one-off to regular?", a: "Yes, at any time." },
      { q: "What if my home needs a big clean first?", a: `Book a deep clean from ${deep}.` },
      { q: "Is there a lock-in contract?", a: "No. Reschedule or cancel free more than 24 hours ahead." },
    ],
    callAPro: { text: `Regular cleans from ${reg} a visit.`, href: "/services/regular-cleaning/", label: "Regular house cleaning" },
  },
  {
    slug: "cleaning-glossary",
    title: "Cleaning Glossary | Bond, Vacate, Deep & Steam Cleaning",
    description: "Plain-English definitions of cleaning terms used in the Illawarra: bond clean, vacate clean, deep clean, steam cleaning, pressure washing and more.",
    h1: "Cleaning glossary",
    primaryKeyword: "cleaning terms glossary",
    pageType: "glossary",
    updated: UPDATED,
    answer: "This glossary defines the cleaning terms tenants, hosts and developers in the Illawarra see most often, from bond clean and condition report to hot-water extraction and covered building area, each linked to the matching Shellharbour Cleaning service.",
    sections: [
      {
        heading: "Terms A to Z",
        list: [
          "Bond-clean guarantee: a promise to re-clean missed end of lease checklist items, under stated conditions; it is not a promise of the bond itself.",
          "Airbnb turnover: a clean between holiday-let guests, including linen changes.",
          "Bond clean: another name for an end of lease clean.",
          "Covered building area: the roofed floor area of a building, used to price new build cleaning.",
          "Condition report: the record of a rental's condition at move-in, used at the final inspection in NSW.",
          "Deep clean: a detailed clean of a lived-in home that removes built-up grime.",
          "End of lease clean: a clean of an empty rental to its move-in condition before the final inspection.",
          "Extra: a task priced separately because it sits outside the agreed scope, such as inside the fridge.",
          "Fair wear and tear: normal deterioration from everyday use that a NSW tenant does not have to fix.",
          "Final inspection: the property manager's check when a tenant moves out.",
          "Firm quote: a price confirmed once the property is verified that does not change for work within the agreed scope.",
          "Hot-water extraction: the professional carpet cleaning method usually called steam cleaning.",
          "Move-in clean: a deep clean of a home before you unpack.",
          "New build clean: a clean of a newly completed building to remove builders' dust before handover.",
          "One-off clean: a single clean, not part of a schedule.",
          "Pressure washing: cleaning hard outdoor surfaces such as driveways with high-pressure water.",
          "Regular clean: a clean on a weekly, fortnightly or monthly schedule.",
          "Rental Bonds Online: the NSW Fair Trading service for lodging and claiming bonds.",
          "Spot-cleaning: removing light marks from walls or surfaces without repainting.",
          "Starting price: the published price for a property size, confirmed or adjusted in the final quote.",
          "Travel loading: a fee for travel to a suburb; Shellharbour Cleaning does not charge one.",
          "Vacate clean: another name for an end of lease clean.",
        ].sort((a, b) => a.localeCompare(b)),
      },
    ],
    faqs: [
      { q: "Is a bond clean the same as an end of lease clean?", a: "Yes. Bond, vacate and end of lease clean all mean the same service." },
      { q: "Is steam cleaning the same as hot-water extraction?", a: "Yes, for carpets." },
      { q: "What is fair wear and tear?", a: "Normal deterioration from everyday use, which a NSW tenant does not have to fix." },
      { q: "What is covered building area?", a: "The roofed floor area of a building, which Shellharbour Cleaning uses to price new build cleaning." },
    ],
    sources: [FAIRTRADING],
    callAPro: { text: "Know what you need? See your price.", href: "/book-now/", label: "See my price" },
  },
  {
    slug: "illawarra-cleaning-prices-statistics",
    title: "Illawarra Cleaning Prices 2026 | Statistics & Ranges",
    description: "Cleaning price figures for Wollongong, Shellharbour, Kiama and Shell Cove in 2026: published rates, marketplace ranges and bond costs, with sources.",
    h1: "Illawarra cleaning prices: 2026 figures",
    primaryKeyword: "illawarra cleaning prices",
    pageType: "guide",
    updated: UPDATED,
    answer: `In 2026, Illawarra marketplace listings show cleaner prices of about $120 to $376 a job depending on town, while Shellharbour Cleaning publishes starting prices of ${reg} to ${P.regularTop} for regular cleaning and ${eol} for end of lease and deep cleaning, by property size.`,
    sections: [
      {
        heading: "Marketplace cleaner prices by town",
        table: {
          caption: "Typical cleaner cost shown on Airtasker town pages (November 2026)",
          head: ["Town", "Typical range", "Median"],
          rows: [
            ["Wollongong", "$120–$290", "$180"],
            ["Shellharbour", "$210–$300", "—"],
            ["Shell Cove", "$200–$366", "$275"],
            ["Kiama", "$150–$376", "—"],
          ],
        },
      },
      {
        heading: "Bond cleaning ranges on the South Coast",
        table: { caption: "The Quote Yard South Coast guide", head: ["Home", "Range"], rows: [["2-bedroom unit", "$310–$530"], ["3–4 bedroom house", "$480–$950"]] },
      },
      {
        heading: "Shellharbour Cleaning published prices",
        table: {
          caption: "Starting prices, GST included",
          head: ["Service", "Price"],
          rows: [
            ["Regular cleaning", `${reg} (studio) to ${P.regularTop} (4 bedrooms)`],
            ["3 bedroom regular", reg3],
            ["Deep cleaning", eol],
            ["End of lease", eol],
            ["Carpet steam", carpet],
            ["New build cleaning", `${P.perSqm} per m² of covered building area`],
            ["Pressure washing", `${P.perSqm} per m², ${P.drivewayMin} driveway minimum`],
          ],
        },
      },
    ],
    faqs: [
      { q: "Where do the marketplace figures come from?", a: "Airtasker town pages and The Quote Yard's South Coast guide, checked November 2026." },
      { q: "Will you publish your own booking averages?", a: "Yes, once at least 30 bookings are completed." },
      { q: "Are these prices GST inclusive?", a: "Shellharbour Cleaning's are. Marketplace figures are as listed." },
      { q: "How often is this page updated?", a: "At least every January and whenever prices change." },
    ],
    sources: [AIRTASKER, QUOTEYARD],
    callAPro: { text: "See your own price, not a range.", href: "/book-now/", label: "See my price" },
  },
];

export function getGuide(slug: string): Guide {
  const g = GUIDES.find((x) => x.slug === slug);
  if (!g) throw new Error(`Unknown guide: ${slug}`);
  return g;
}
