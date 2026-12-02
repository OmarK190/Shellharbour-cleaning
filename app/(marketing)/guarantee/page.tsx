import Link from "next/link";
import { pageMeta } from "@/lib/seo/registry";
import { GUARANTEE } from "@/content/policy";
import { PageShell, Section, FaqBlock, CtaBand, SharedCopy } from "@/components/pages/Common";

export const metadata = pageMeta("/guarantee/");

export default function GuaranteePage() {
  return (
    <PageShell
      pageType="company"
      crumbs={[{ name: "Our guarantee", path: "/guarantee/" }]}
      h1="Our bond-clean guarantee"
      intro="Shellharbour Cleaning's bond-clean guarantee applies to end of lease cleans in Shellharbour, Kiama, Dapto and Wollongong. These are its conditions."
    >
      <Section title="The guarantee">
        <SharedCopy>{GUARANTEE.endOfLease}</SharedCopy>
        <p className="mt-3 max-w-prose">{GUARANTEE.noBondPromise}</p>
      </Section>
      <Section title="How to claim">
        <ol className="max-w-prose list-decimal space-y-2 pl-5">
          <li>Within 24 hours of the end of lease clean, send us photos of the checklist items that were missed.</li>
          <li>We reply within 48 hours and book a time to come back.</li>
          <li>We re-clean those areas at no cost to you.</li>
          <li>If you are still unhappy after the re-clean, we refund the clean in full within 15 days.</li>
        </ol>
      </Section>
      <Section title="What the guarantee covers">
        <p className="max-w-prose">
          The guarantee covers every item on the{" "}
          <Link href="/end-of-lease-cleaning-checklist/" className="text-escarpment underline underline-offset-2">
            end of lease checklist
          </Link>{" "}
          and any extras included in your agreed quote. It does not cover work outside that agreed scope, damage that existed before the clean, or marks that cleaning
          cannot remove, and we tell you before starting if we see any of those.
        </p>
      </Section>
      <Section title="Timing with your property manager">
        <p className="max-w-prose">
          The 24-hour window starts from the clean, so book the clean a day or two before the final inspection. If the property manager flags a checklist item within
          that window, forward their note and photos and Shellharbour Cleaning comes back to re-clean those areas.
        </p>
      </Section>
      <Section title="Other services">
        <ul className="max-w-prose list-disc space-y-2 pl-5">
          <li>The bond-clean guarantee applies to end of lease cleans only.</li>
          <li>{GUARANTEE.regular}</li>
          <li>{GUARANTEE.consumerLaw}</li>
        </ul>
      </Section>
      <FaqBlock
        faqs={[
          { q: "Which services does the guarantee cover?", a: "End of lease cleans only. Regular house cleaning has no re-clean guarantee." },
          { q: "How long do I have to report a problem?", a: "24 hours from the end of the end of lease clean, with photos of the areas." },
          { q: "Do I pay for the re-clean?", a: "No. Re-cleaning missed checklist items is free." },
          { q: "Do you guarantee my bond back?", a: `No. ${GUARANTEE.noBondPromise}` },
          { q: "When do I get a refund?", a: "If you are still unhappy after the re-clean, the end of lease clean is refunded in full within 15 days." },
        ]}
        title="Guarantee questions"
      />
      <CtaBand />
    </PageShell>
  );
}
