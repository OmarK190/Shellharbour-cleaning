import type { Post } from "./types";
import { PRICE_TEXT as P, CARPET_RULE } from "@/lib/pricing/rates";

const from = P.eolFrom; // $300 (studio)
const to = P.eolTop; // $800 (4 bedrooms)
const twoBed = P.eol2Bed; // $480

export const endOfLeaseCleaningCost: Post = {
  slug: "end-of-lease-cleaning-cost",
  title: "End of Lease Cleaning Cost Illawarra | 2026 Price Guide",
  description: `End of lease cleaning in Wollongong, Shellharbour, Kiama and Dapto costs ${from} to ${to} with Shellharbour Cleaning. What changes the price and how to save.`,
  h1: "How much does end of lease cleaning cost in Wollongong and the Illawarra?",
  primaryKeyword: "end of lease cleaning cost",
  published: "2026-11-19",
  updated: "2026-11-30",
  author: { name: "Shellharbour Cleaning team", role: "End of lease cleaning, Illawarra" },
  answer: `End of lease cleaning with Shellharbour Cleaning starts from ${from} for a studio to ${to} for a four-bedroom home, including GST. The price covers the full bond-clean checklist across Wollongong, Shellharbour, Kiama and Dapto, and the final quote is confirmed once we verify the property's actual size and condition.`,
  tldr: [
    `Shellharbour Cleaning's end of lease starting prices run from ${from} (studio) to ${to} (4 bedrooms), set by property size.`,
    "Carpet steam cleaning and work outside the checklist are the extras that change the final cost most.",
    "A firm quote plus a written bond-clean guarantee costs less overall than a cheap hourly quote that needs a second visit.",
  ],
  sections: [
    {
      heading: "What does an end of lease clean cost in the Illawarra?",
      paragraphs: [
        `An end of lease clean with Shellharbour Cleaning starts from ${from} for a studio, ${P.tier1Bed} for one bedroom, ${twoBed} for two bedrooms, ${P.tier3Bed} for three bedrooms and ${to} for four bedrooms, including GST, for homes in Wollongong, Shellharbour, Kiama and Dapto. Homes with more than four bedrooms are quoted individually.`,
        `Marketplace prices for end of lease cleaning in the Illawarra vary far more than published starting prices. Airtasker listings for Shellharbour show end of lease jobs posted between about $150 and $500, and The Quote Yard's South Coast guide puts a bond clean for a two-bedroom unit at $310 to $530 and a three- or four-bedroom house at $480 to $950, so the Shellharbour Cleaning two-bedroom starting price of ${twoBed} sits within the South Coast range.`,
      ],
      table: {
        caption: "End of lease cleaning prices in the Illawarra (GST included)",
        head: ["Source", "Price shown", "What the price covers"],
        rows: [
          ["Shellharbour Cleaning", `${from}–${to} starting prices`, "Full bond-clean checklist, set by property size"],
          ["Airtasker, Shellharbour listings", "About $150–$500", "Individual job posts; scope set by each tasker"],
          ["The Quote Yard, South Coast guide", "$310–$530 (2-bed unit), $480–$950 (3–4 bed house)", "Indicative ranges, not quotes"],
        ],
      },
    },
    {
      heading: "What changes the price of a bond clean?",
      paragraphs: [
        "The biggest factor in the price of a bond clean in Wollongong or Shellharbour is the size of the home, from a studio to four bedrooms, because every extra room adds floors, skirting boards, wardrobes and window sills that take time to bring back to inspection standard. Shellharbour Cleaning uses property size to set its end of lease starting price.",
        `Carpet steam cleaning changes the total more than any other extra on an Illawarra end of lease job. Tenants in NSW should check their lease and the move-in condition report to see whether carpet cleaning is needed, and Shellharbour Cleaning prices carpet steam cleaning at ${CARPET_RULE}, so tenants pay only for the rooms that are carpeted.`,
        "The actual condition of the property also matters in Kiama, Dapto or Wollongong. Shellharbour Cleaning bases the first quote on the tenant's description and photos, then confirms the final quote and scope once the property's actual size and condition are verified, and asks tenants to remove furniture and rubbish before the clean.",
      ],
    },
    {
      heading: "Is a firm quote or an hourly rate cheaper for end of lease cleaning?",
      paragraphs: [
        "A firm end of lease quote is usually cheaper overall for tenants in the Illawarra because the risk of the job running over sits with the cleaning company, not the tenant. Shellharbour Cleaning keeps its confirmed quote firm, with no extra charges for work within the agreed scope, so a tenant in Shellharbour or Wollongong does not pay more if the oven takes longer than expected.",
        "An hourly end of lease quote can look cheaper in Wollongong until the clean runs past the estimated hours or the property manager asks for a second visit. Tenants comparing quotes should ask whether the price is firm, what the checklist covers, and what the guarantee conditions are if the agent flags something at the final inspection.",
      ],
    },
    {
      heading: "What does the Shellharbour Cleaning end of lease price include?",
      paragraphs: [
        "The Shellharbour Cleaning end of lease price includes the kitchen benchtops, cupboards inside and out, stovetop, range hood, oven and sink, every bathroom's shower screen, tiles, toilet, vanity and mirror, and the bedrooms, living areas, laundry and hallways, with wardrobes, window sills, skirting boards and light switches wiped and floors vacuumed and mopped.",
        `Extras outside the Shellharbour Cleaning end of lease checklist include carpet steam cleaning, fridge cleaning from ${P.fridgeSingle}, window cleaning at ${P.window} a window and sliding glass doors at ${P.slidingDoor} a door. Work already on the checklist is never charged twice, and any extra a tenant in Kiama or Dapto asks for is quoted and approved before it starts.`,
      ],
    },
    {
      heading: "How can tenants save money on end of lease cleaning in NSW?",
      paragraphs: [
        "Tenants in NSW can save money on end of lease cleaning by booking the clean after all furniture and rubbish have been removed, because Shellharbour Cleaning and most Illawarra cleaners can then finish the job faster and without working around boxes. Booking a weekday slot a few days before the final inspection also leaves room to fix anything the property manager points out.",
        "Reading the original condition report before booking helps tenants in Wollongong and Shellharbour avoid paying for cleaning the property never needed. NSW Fair Trading explains that a tenant must leave the premises in the same condition as at the start of the tenancy, apart from fair wear and tear, so marks that were recorded at move-in do not need to be removed at move-out.",
      ],
    },
    {
      heading: "What happens if the agent is not happy after the clean?",
      paragraphs: [
        "If a property manager in the Illawarra flags a missed checklist item after a Shellharbour Cleaning end of lease clean, the tenant sends photos within 24 hours of the clean and Shellharbour Cleaning replies within 48 hours and re-cleans those areas at no cost, refunding the clean within 15 days if the tenant is still unhappy. The bond decision itself rests with the landlord or property manager.",
        "Bond disputes in NSW are handled through NSW Fair Trading's Rental Bonds Online and, where a tenant and landlord cannot agree, the NSW Civil and Administrative Tribunal. A written cleaning checklist and a tax invoice from Shellharbour Cleaning give a tenant in Wollongong, Shellharbour, Kiama or Dapto clear evidence of what was cleaned and when.",
      ],
    },
  ],
  callAPro: {
    text: `Moving out of a home in Wollongong, Shellharbour, Kiama or Dapto? See your end of lease starting price from ${from} in a few taps, backed by our conditional bond-clean guarantee.`,
    href: "/services/end-of-lease-cleaning/",
    label: "End of lease cleaning prices",
  },
  faqs: [
    {
      q: "How much is a bond clean for a 2-bedroom unit in Wollongong?",
      a: `A bond clean for a two-bedroom unit with Shellharbour Cleaning starts from ${twoBed}, including GST. The final quote is confirmed once we verify the property's actual size and condition.`,
    },
    {
      q: "Does end of lease cleaning include carpet cleaning?",
      a: `No. Carpet steam cleaning is an extra at ${CARPET_RULE}.`,
    },
    {
      q: "How long does an end of lease clean take?",
      a: "A small unit usually takes a few hours and a large house can take most of a day, depending on property size and condition. Shellharbour Cleaning prices by property size, so the time taken does not change a confirmed quote.",
    },
    {
      q: "Is GST included in the price?",
      a: "Yes. Every Shellharbour Cleaning price includes GST, and each job comes with a tax invoice showing the business ABN.",
    },
    {
      q: "When should I book my end of lease clean?",
      a: "Book the clean for after furniture is removed and a day or two before the final inspection, so a missed checklist item can be reported within the 24-hour guarantee window.",
    },
  ],
  sources: [
    { label: "NSW Fair Trading — ending a tenancy and getting your bond back", url: "https://www.fairtrading.nsw.gov.au/housing-and-property/renting" },
    { label: "Airtasker — end of lease cleaning in Shellharbour", url: "https://www.airtasker.com/au/services/end-of-lease-cleaning/shellharbour-nsw/" },
    { label: "The Quote Yard — hire a cleaner on the South Coast", url: "https://www.thequoteyard.com.au/services/hire-cleaner-south-coast-nsw" },
  ],
  related: ["how-much-does-carpet-cleaning-cost", "house-cleaning-prices-wollongong"],
};
