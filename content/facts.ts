// /facts/ page (PRD FR52, AI Visibility Checklist "THE /FACTS OR /ABOUT PAGE").
// Every fact derives from config/site.ts or lib/pricing/rates.ts; unresolved launch blockers are omitted.
import { SITE, isResolved } from "@/config/site";
import { PRICE_TEXT as P, CARPET_RULE } from "@/lib/pricing/rates";
import { GUARANTEE } from "@/content/policy";

export const FACTS_UPDATED = "2026-11-30";

export type Fact = { label: string; value: string; href?: string };

export function factsList(): Fact[] {
  const facts: Fact[] = [
    { label: "Business name", value: SITE.name },
    { label: "ABN", value: SITE.abn },
    {
      label: "What we do",
      value:
        "Regular house cleaning, deep cleaning, end of lease (bond) cleaning, carpet steam cleaning, new build cleaning for developers, pressure washing, Airbnb and holiday-let turnovers, and small office cleaning.",
    },
    { label: "Who we serve", value: "Households, tenants, landlords, property managers, developers and builders, holiday-let hosts and small businesses." },
    { label: "Service areas", value: SITE.hubs.map((h) => h.name).join(", ") + " (NSW, Illawarra region)", href: "/locations/" },
    { label: "Hours", value: SITE.hours.display },
    {
      label: "Prices",
      value: `Starting prices, GST included: end of lease and deep cleaning ${P.eolFrom} (studio) to ${P.eolTop} (4 bedrooms); regular house cleaning ${P.regularFrom} to ${P.regularTop}, at 75% of the end of lease price; carpet steam cleaning ${CARPET_RULE}; new build cleaning ${P.perSqm} per m² of covered building area; pressure washing ${P.perSqm} per m² with a ${P.drivewayMin} driveway minimum; Airbnb turnovers from ${P.airbnbFrom}. Larger properties are quoted individually.`,
      href: "/pricing/",
    },
    {
      label: "Guarantee",
      value: `End of lease cleans only: report a missed checklist item within 24 hours with photos; we reply within 48 hours and re-clean free; full refund within 15 days if still unhappy after the re-clean. The bond itself is not guaranteed. ${GUARANTEE.regular}`,
      href: "/guarantee/",
    },
    { label: "Quotes", value: "Initial quotes are based on the property description and photos; the final quote and scope are confirmed once the property's actual size and condition are verified. No extra charges for work within the agreed scope." },
    { label: "Payment", value: "Pay upfront or after the clean, once the final quote is confirmed. No call-out fee, no booking fee, no travel loading." },
    { label: "Cancellations", value: "Free changes more than 24 hours before the start; 50% fee for cancellations within 24 hours." },
  ];
  if (SITE.foundingDate) facts.push({ label: "Founded", value: SITE.foundingDate });
  if (isResolved(SITE.phone)) facts.push({ label: "Phone", value: SITE.phone.display });
  if (isResolved(SITE.email)) facts.push({ label: "Email", value: SITE.email });
  if (isResolved(SITE.address) && SITE.address) {
    const a = SITE.address;
    facts.push({ label: "Address", value: `${a.streetAddress}, ${a.addressLocality} ${a.addressRegion} ${a.postalCode}` });
  }
  return facts;
}
