import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pageMeta } from "@/lib/seo/registry";
import { SERVICES, getService } from "@/content/services";
import { CITY_SERVICES } from "@/content/cityServices";
import { SITE } from "@/config/site";
import { siteUrl } from "@/config/site";
import { serviceOfferJsonLd } from "@/lib/seo/schema";
import { JsonLd } from "@/components/layout/JsonLd";
import { PageShell, Section, FaqBlock, CtaBand, Ticks, QuotePromise, SharedCopy } from "@/components/pages/Common";

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  return pageMeta(`/services/${slug}/`);
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!SERVICES.some((s) => s.slug === slug)) notFound();
  const s = getService(slug);
  const url = `${siteUrl()}/services/${s.slug}/`;
  const offer = serviceOfferJsonLd(s.slug, s.name, url);
  const serviceLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.name,
    serviceType: s.name,
    description: s.intro,
    provider: { "@id": `${siteUrl()}/#organization` },
    areaServed: SITE.hubs.map((h) => ({ "@type": "City", name: `${h.name}, NSW` })),
    url,
    ...(offer ? { offers: offer } : {}),
  };

  return (
    <PageShell pageType="service" crumbs={[{ name: "Services", path: "/services/" }, { name: s.name, path: `/services/${s.slug}/` }]} h1={s.h1} intro={s.intro}>
      <p className="mt-6 inline-block rounded-card bg-sea-glass px-5 py-3 font-display text-xl font-bold text-deep-water">{s.price}</p>
      {s.priced && <p className="mt-2 text-sm">Prices include GST. The final quote is confirmed once we verify the property.</p>}
      <p className="mt-6">
        <Link href={s.cta.href} data-event="quote_started" className="rounded-control bg-coral px-6 py-3 font-semibold text-paper hover:brightness-95">
          {s.cta.label}
        </Link>
      </p>

      <Section title={`Who ${s.name.toLowerCase()} is for`}>
        <Ticks items={s.whoFor} />
      </Section>

      <Section title="What's included">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {s.includes.map((room) => (
            <div key={room.name} className="rounded-card border border-sea-glass p-5">
              <h3 className="text-xl font-bold">{room.name}</h3>
              <div className="mt-3">
                <Ticks items={room.tasks} />
              </div>
            </div>
          ))}
        </div>
        {s.quoteOnly && s.quoteOnly.length > 0 && (
          <div className="mt-6 max-w-prose rounded-card border-2 border-coral p-5">
            <h3 className="text-lg font-bold">Needs a specific quote</h3>
            <p className="mt-1">These are not assumed in the starting price. We quote them before starting and only go ahead with your approval.</p>
            <ul className="mt-3 list-disc space-y-1 pl-5">
              {s.quoteOnly.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        )}
      </Section>

      {s.addOns.length > 0 && (
        <Section title="Extras, GST included">
          <p className="mb-3 max-w-prose">Extras are charged only for work outside the agreed scope of your clean. We never charge twice for work already in your quote.</p>
          <Ticks items={s.addOns} />
        </Section>
      )}

      {s.priced && <QuotePromise />}

      <Section title="Guarantee">
        <SharedCopy>{s.guarantee}</SharedCopy>
        {s.slug === "end-of-lease-cleaning" && (
          <p className="mt-3">
            <Link href="/guarantee/" className="font-semibold text-escarpment underline underline-offset-2">
              Read the bond-clean guarantee conditions
            </Link>
          </p>
        )}
      </Section>

      <Section title="Areas we clean">
        <ul className="flex flex-wrap gap-3">
          {SITE.hubs.map((h) => {
            const hasCityPage = CITY_SERVICES.some((c) => c.hub === h.slug && c.service === s.slug);
            return (
              <li key={h.slug}>
                <Link
                  href={hasCityPage ? `/${h.slug}/${s.slug}/` : h.path}
                  className="inline-block rounded-full bg-sea-glass px-4 py-2 font-semibold text-deep-water hover:underline"
                >
                  {s.name} in {h.name}
                </Link>
              </li>
            );
          })}
        </ul>
      </Section>

      <FaqBlock faqs={s.faqs} />
      <CtaBand />
      <JsonLd data={serviceLd} />
    </PageShell>
  );
}
