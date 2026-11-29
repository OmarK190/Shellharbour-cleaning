import Link from "next/link";
import { pageMeta } from "@/lib/seo/registry";
import { SERVICES } from "@/content/services";
import { GUARANTEE, STARTING_PRICE_NOTE } from "@/content/policy";
import { siteUrl } from "@/config/site";
import { PROPERTY_TIERS, EXTRAS_LIST, PRICE_TEXT as P, CARPET_RULE, tierPriceCents, exGstCents, formatAudCents } from "@/lib/pricing/rates";
import { serviceOfferJsonLd } from "@/lib/seo/schema";
import { JsonLd } from "@/components/layout/JsonLd";
import { PageShell, Section, FaqBlock, CtaBand, QuotePromise } from "@/components/pages/Common";

export const metadata = pageMeta("/pricing/");

const PRICES_CHECKED = "November 2026";

const offers = SERVICES.map((s) => serviceOfferJsonLd(s.slug, s.name, `${siteUrl()}/services/${s.slug}/`)).filter(Boolean);

const cell = "border-b border-sea-glass p-2";
const head = "border-b-2 border-deep-water p-2";
const pair = (incl: number) => `${formatAudCents(exGstCents(incl))} / ${formatAudCents(incl)}`;

export default function PricingPage() {
  return (
    <PageShell
      pageType="pricing"
      crumbs={[{ name: "Pricing", path: "/pricing/" }]}
      h1="Cleaning prices in the Illawarra"
      intro={`Shellharbour Cleaning publishes its starting prices by property size. End of lease and deep cleaning start from ${P.eolFrom} for a studio to ${P.eolTop} for 4 bedrooms, regular house cleaning from ${P.regularFrom} to ${P.regularTop}, and carpet steam cleaning is ${CARPET_RULE}. All prices include GST.`}
    >
      <p className="mt-3 text-sm">
        <strong>Prices checked {PRICES_CHECKED}.</strong> {STARTING_PRICE_NOTE}
      </p>

      <Section title="Starting prices by property size">
        <div className="overflow-x-auto">
          <table className="w-full max-w-3xl border-collapse text-left" data-testid="tier-table">
            <caption className="mb-2 text-left font-semibold">Starting prices, excluding GST / including GST</caption>
            <thead>
              <tr>
                <th scope="col" className={head}>
                  Property
                </th>
                <th scope="col" className={head}>
                  End of Lease and Deep, ex/incl GST
                </th>
                <th scope="col" className={head}>
                  Regular, ex/incl GST
                </th>
              </tr>
            </thead>
            <tbody>
              {PROPERTY_TIERS.map((t) => (
                <tr key={t.size}>
                  <th scope="row" className={`${cell} font-semibold`}>
                    {t.label}
                  </th>
                  <td className={cell}>{pair(tierPriceCents("end-of-lease-cleaning", t.size))}</td>
                  <td className={cell}>{pair(tierPriceCents("regular-cleaning", t.size))}</td>
                </tr>
              ))}
              <tr>
                <th scope="row" className={`${cell} font-semibold`}>
                  5+ bedrooms or larger
                </th>
                <td className={cell} colSpan={2}>
                  Quote only.{" "}
                  <Link href="/contact/" className="text-escarpment underline underline-offset-2">
                    Contact us for a quote
                  </Link>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-3 max-w-prose text-sm">
          Regular house cleaning is priced at 75% of the End of Lease price for the same property size. End of Lease and Deep cleaning share one{" "}
          <Link href="/end-of-lease-cleaning-checklist/" className="text-escarpment underline underline-offset-2">
            room-by-room checklist
          </Link>
          .
        </p>
      </Section>

      <Section title="Prices by service">
        <div className="overflow-x-auto">
          <table className="w-full max-w-3xl border-collapse text-left">
            <caption className="mb-2 text-left font-semibold">Shellharbour Cleaning starting prices, GST included</caption>
            <thead>
              <tr>
                <th scope="col" className={head}>
                  Service
                </th>
                <th scope="col" className={head}>
                  Price
                </th>
              </tr>
            </thead>
            <tbody>
              {SERVICES.map((s) => (
                <tr key={s.slug}>
                  <td className={cell}>
                    <Link href={`/services/${s.slug}/`} className="text-escarpment underline underline-offset-2">
                      {s.name}
                    </Link>
                  </td>
                  <td className={cell}>{s.price}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section title="Cleaning extras">
        <p className="mb-3 max-w-prose">
          Extras are charged only for work outside the agreed scope of your clean, and we never charge twice for work already in your quote. Inside the oven, window
          sills, range top degreasing and shower screen soap scum are already on the End of Lease and Deep checklist, so they are not charged again on those cleans.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full max-w-3xl border-collapse text-left">
            <caption className="mb-2 text-left font-semibold">Extras, GST included</caption>
            <thead>
              <tr>
                <th scope="col" className={head}>
                  Extra
                </th>
                <th scope="col" className={head}>
                  Price
                </th>
              </tr>
            </thead>
            <tbody>
              {EXTRAS_LIST.map((e) => (
                <tr key={e.name}>
                  <td className={cell}>{e.name}</td>
                  <td className={cell}>{e.price}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <QuotePromise />

      <Section title="Guarantees">
        <ul className="max-w-prose list-disc space-y-2 pl-5">
          <li>
            End of lease: conditional bond-clean guarantee.{" "}
            <Link href="/guarantee/" className="text-escarpment underline underline-offset-2">
              Read the conditions
            </Link>
            . {GUARANTEE.noBondPromise}
          </li>
          <li>{GUARANTEE.regular}</li>
          <li>{GUARANTEE.consumerLaw}</li>
        </ul>
      </Section>

      <Section title="The fine print">
        <ul className="max-w-prose list-disc space-y-2 pl-5">
          <li>Pay upfront or after the clean, once your final quote is confirmed. The price estimator does not take payments.</li>
          <li>Free changes more than 24 hours before the start time; a 50% fee applies to cancellations within 24 hours.</li>
          <li>No call-out fee, no booking fee and no travel loading anywhere in the four areas we serve.</li>
          <li>No frequency discount is published for weekly or fortnightly visits.</li>
          <li>
            A regular clean does not cover rubbish removal beyond your bins, pest control, repairs or gardening. See{" "}
            <Link href="/terms/" className="text-escarpment underline underline-offset-2">
              our terms
            </Link>
            .
          </li>
        </ul>
      </Section>

      <FaqBlock
        faqs={[
          { q: "How much does house cleaning cost in Wollongong and Shellharbour?", a: `Regular house cleaning starts from ${P.regularFrom} for a studio and ${P.regular3Bed} for 3 bedrooms, GST included.` },
          { q: "What does an end of lease clean cost?", a: `From ${P.eolFrom} for a studio to ${P.eolTop} for 4 bedrooms, GST included. Larger homes are quoted individually.` },
          { q: "Do prices include GST?", a: "Yes. The table also shows each price excluding GST, and every job comes with a tax invoice." },
          { q: "Are there call-out or travel fees?", a: "No. There is no call-out fee, booking fee or travel loading in any area we serve." },
        ]}
        title="Pricing questions"
      />
      <CtaBand />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "OfferCatalog", name: "Shellharbour Cleaning prices", itemListElement: offers }} />
    </PageShell>
  );
}
