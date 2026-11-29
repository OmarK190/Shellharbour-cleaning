import Link from "next/link";
import { pageMeta } from "@/lib/seo/registry";
import { SITE } from "@/config/site";
import { QUOTE_PROMISE, GUARANTEE } from "@/content/policy";
import { PageShell, Section, SharedCopy } from "@/components/pages/Common";

export const metadata = pageMeta("/terms/");

export default function TermsPage() {
  return (
    <PageShell
      pageType="legal"
      crumbs={[{ name: "Terms of service", path: "/terms/" }]}
      h1="Terms of service"
      intro={`These terms apply to cleaning services provided by ${SITE.name} (ABN ${SITE.abn}) in Shellharbour, Kiama, Dapto and Wollongong. Nothing in these terms limits your rights under the Australian Consumer Law. Last updated 30 November 2026.`}
    >
      <Section title="Quotes, prices and payment">
        <p className="max-w-prose">
          Prices published on our website are starting prices and include GST. Larger or unusual properties are quoted individually. You can pay upfront or after the
          clean, by card processed by Stripe, once your final quote is confirmed. There is no call-out fee, booking fee or travel loading.
        </p>
        <SharedCopy className="mt-3 max-w-prose">{QUOTE_PROMISE}</SharedCopy>
      </Section>
      <Section title="Extras">
        <p className="max-w-prose">
          Extras are charged only for work outside the agreed scope, at the prices on our{" "}
          <Link href="/pricing/" className="text-escarpment underline underline-offset-2">
            pricing page
          </Link>
          . We never charge twice for work already included in your quote.
        </p>
      </Section>
      <Section title="Changes and cancellations">
        <p className="max-w-prose">
          You can reschedule or cancel free of charge more than 24 hours before the booked start time. Cancellations within 24 hours of the start time incur a fee of 50% of
          the booking price. If we need to cancel, you pay nothing and we offer you the next available time.
        </p>
      </Section>
      <Section title="What a standard clean does not cover">
        <p className="max-w-prose">
          A standard clean does not include rubbish removal beyond your bins, pest control, repairs, gardening, or extras outside the agreed scope. We may decline work that
          is unsafe, such as cleaning at heights without safe access or handling hazardous materials.
        </p>
      </Section>
      <Section title="Bond-clean guarantee and refunds">
        <p className="max-w-prose">
          End of lease cleans carry our bond-clean guarantee: if an item on the end of lease checklist was missed, tell us within 24 hours of the clean with photos. We
          reply within 48 hours and re-clean those areas at no cost. If you are still unhappy after the re-clean, we refund the clean in full within 15 days. The full
          conditions are on our{" "}
          <Link href="/guarantee/" className="text-escarpment underline underline-offset-2">
            guarantee page
          </Link>
          . {GUARANTEE.noBondPromise}
        </p>
        <p className="mt-3 max-w-prose">
          {GUARANTEE.regular} There is no refund if a job finishes early. {GUARANTEE.consumerLaw}
        </p>
      </Section>
    </PageShell>
  );
}
