import Link from "next/link";
import { pageMeta } from "@/lib/seo/registry";
import { PageShell, Section } from "@/components/pages/Common";
import { PriceEstimator } from "@/components/pages/PriceEstimator";
import { QUOTE_PROMISE } from "@/content/policy";

export const metadata = pageMeta("/book-now/");

export default function BookNowPage() {
  return (
    <PageShell
      pageType="pricing"
      crumbs={[{ name: "See your price", path: "/book-now/" }]}
      h1="See your starting cleaning price"
      intro="Choose a service and property size to see the Shellharbour Cleaning starting price straight away, with GST included and the amount excluding GST. Prices are the same in Shellharbour, Kiama, Dapto and Wollongong, and no name or card is needed to see them."
    >
      <PriceEstimator />
      <Section title="How quoting works">
        <ol className="max-w-prose list-decimal space-y-2 pl-5">
          <li>See your starting price here, with GST included.</li>
          <li>
            <Link href="/contact/" className="text-escarpment underline underline-offset-2">
              Contact us
            </Link>{" "}
            with a short description and photos of the property.
          </li>
          <li>We confirm the final quote and scope once we verify the property&apos;s actual size and condition.</li>
        </ol>
        <p className="mt-4 max-w-prose">{QUOTE_PROMISE}</p>
        <p className="mt-4 max-w-prose rounded-card bg-sand p-4">
          This page is a price estimator only: it does not take bookings or payments. The{" "}
          <Link href="/pricing/" className="text-escarpment underline underline-offset-2">
            full price list
          </Link>{" "}
          covers every service, including carpet steam cleaning, new build cleaning, pressure washing and Airbnb turnovers.
        </p>
      </Section>
    </PageShell>
  );
}
