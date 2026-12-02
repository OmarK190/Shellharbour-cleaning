import type { Post } from "./types";
import { PRICE_TEXT as P } from "@/lib/pricing/rates";

const from = P.regularFrom; // $225 (studio)
const top = P.regularTop; // $600 (4 bedrooms)
const example = P.regular3Bed; // $450 (3 bedrooms)
const deep = P.deepFrom; // $300

export const houseCleaningPricesWollongong: Post = {
  slug: "house-cleaning-prices-wollongong",
  title: "House Cleaning Prices Wollongong | What a Cleaner Costs",
  description: `A regular house clean in Wollongong and the Illawarra starts from ${from} with Shellharbour Cleaning. Compare property-size, hourly and marketplace prices.`,
  h1: "How much does a house cleaner cost in Wollongong and the Illawarra?",
  primaryKeyword: "house cleaning prices",
  published: "2026-11-19",
  updated: "2026-11-30",
  author: { name: "Shellharbour Cleaning team", role: "Regular house cleaning, Illawarra" },
  answer: `A regular house clean from Shellharbour Cleaning starts from ${from} a visit for a studio and ${example} for a three-bedroom home, including GST, across Wollongong, Shellharbour, Kiama and Dapto. Deep cleans start from ${deep}, and the final quote is confirmed once we verify the property's size and condition.`,
  tldr: [
    `Shellharbour Cleaning's regular cleans start from ${from} for a studio and ${example} for 3 bedrooms.`,
    "Illawarra marketplace listings show cleaner prices ranging from about $120 to $376 a job, with wide variation in scope.",
    "Property size, condition and extras are what move the price of a house clean.",
  ],
  sections: [
    {
      heading: "What does a regular house clean cost in Wollongong?",
      paragraphs: [
        `A regular house clean booked with Shellharbour Cleaning starts from ${from} a visit for a studio and rises to ${top} for a four-bedroom home, including GST, in Wollongong, Shellharbour, Kiama and Dapto. There is no call-out fee, booking fee or travel loading anywhere in the four Illawarra areas Shellharbour Cleaning serves.`,
        `A regular clean of a three-bedroom home in the Illawarra starts from ${example} a visit with Shellharbour Cleaning, which is 75% of the end of lease price for the same size. Homes with more than four bedrooms are quoted individually, and every quote is confirmed once the property's actual size and condition are verified.`,
      ],
    },
    {
      heading: "How do Illawarra cleaning prices compare?",
      paragraphs: [
        "Marketplace listings give a rough picture of what households in the Illawarra pay for a cleaner. Airtasker's Wollongong page shows a typical cleaner cost of about $120 to $290 with a median of $180, its Shellharbour page shows $210 to $300, Shell Cove shows $200 to $366 with a median of $275, and Kiama shows $150 to $376.",
        `Marketplace prices for cleaning in Wollongong and Shellharbour are set by individual job posters and taskers, so the scope behind each figure varies widely. Shellharbour Cleaning publishes starting prices by property size with a written checklist for every regular clean, which lets a household compare like with like instead of comparing a two-hour tidy with a deep clean.`,
      ],
      table: {
        caption: "House cleaning prices in the Illawarra (GST included where stated)",
        head: ["Source", "Price shown", "Notes"],
        rows: [
          ["Shellharbour Cleaning", `From ${from} (studio) to ${top} (4 bedrooms); ${example} for 3 bedrooms`, "Published starting prices and checklist"],
          ["Airtasker, Wollongong", "About $120–$290, median $180", "Individual job posts"],
          ["Airtasker, Shellharbour", "About $210–$300", "Individual job posts"],
          ["Airtasker, Shell Cove", "About $200–$366, median $275", "Individual job posts"],
          ["Airtasker, Kiama", "About $150–$376", "Individual job posts"],
        ],
      },
    },
    {
      heading: "Is hourly or property-size pricing better value?",
      paragraphs: [
        "Hourly cleaning suits Wollongong and Shellharbour households that are happy to agree the time each visit takes, but the final invoice can move if the clean runs long. Shellharbour Cleaning prices regular cleans by property size instead, and keeps a confirmed quote firm, with no extra charges for work within the agreed scope.",
        `Property-size pricing also suits one-off jobs in the Illawarra where the scope is clear, such as end of lease cleaning and deep cleaning. Shellharbour Cleaning prices deep and end of lease cleaning from ${deep} for a studio, because those jobs follow one shared checklist and the customer benefits from knowing the full cost before the cleaner arrives.`,
      ],
    },
    {
      heading: "What affects the price of a house clean?",
      paragraphs: [
        "Property size is the biggest factor in the price of a house clean in Kiama, Dapto, Shellharbour or Wollongong, from a studio to four bedrooms. Shellharbour Cleaning quotes homes with more than four bedrooms, extra living areas or extra bathrooms individually, because those homes take noticeably longer than the published tiers allow for.",
        "The condition of the home also changes what a house clean costs in the Illawarra. Shellharbour Cleaning bases the first quote on the customer's description and photos, then confirms the final quote and scope once the property's actual size and condition are verified, so a home that has not been cleaned for months is priced fairly.",
        `Extras change the total of an Illawarra house clean only when the customer asks for them. Shellharbour Cleaning lists two-stage oven cleaning at ${P.oven}, fridge cleaning from ${P.fridgeSingle}, window cleaning at ${P.window} a window and carpet steam cleaning as separate extras, quoted and approved before any work outside the agreed scope starts.`,
      ],
    },
    {
      heading: "How can you keep house cleaning costs down?",
      paragraphs: [
        "Booking a regular clean every week or fortnight keeps house cleaning costs down for Wollongong and Shellharbour households, because each visit takes less time when grime has not built up. Clearing benches, floors and bathroom surfaces of clutter before the cleaner arrives also lets Shellharbour Cleaning spend the booked time cleaning rather than tidying.",
        "Choosing only the extras you need keeps the cost of an Illawarra house clean predictable. Shellharbour Cleaning publishes the price of each extra and does no work outside the agreed scope without the customer's approval, so households in Kiama, Dapto, Shellharbour and Wollongong stay in control of the final amount.",
      ],
    },
  ],
  callAPro: {
    text: `See your house cleaning starting price for Wollongong, Shellharbour, Kiama or Dapto in a few taps: regular cleans from ${from}, GST included.`,
    href: "/services/regular-cleaning/",
    label: "Regular house cleaning",
  },
  faqs: [
    {
      q: "What is the lowest price for a regular clean?",
      a: `A regular clean of a studio starts from ${from}, including GST.`,
    },
    {
      q: "Do prices include GST?",
      a: "Yes. Every Shellharbour Cleaning house cleaning price includes GST, and each job comes with a tax invoice showing the business ABN.",
    },
    {
      q: "Do you offer weekly or fortnightly discounts?",
      a: "Shellharbour Cleaning does not publish a frequency discount. Regular visits are priced by property size.",
    },
    {
      q: "Are prices the same across Wollongong, Shellharbour, Kiama and Dapto?",
      a: "Yes. The same published starting prices apply across all four areas, with no travel loading.",
    },
  ],
  sources: [
    { label: "Airtasker — cleaners in Wollongong", url: "https://www.airtasker.com/cleaning/wollongong-nsw" },
    { label: "Airtasker — cleaners in Shellharbour", url: "https://www.airtasker.com/au/services/cleaning/shellharbour-nsw" },
    { label: "Airtasker — cleaners in Shell Cove", url: "https://www.airtasker.com/au/services/cleaning/shell-cove-nsw/" },
    { label: "Airtasker — cleaners in Kiama", url: "https://www.airtasker.com/au/services/cleaning/kiama-nsw" },
  ],
  related: ["end-of-lease-cleaning-cost", "how-much-does-carpet-cleaning-cost"],
};
