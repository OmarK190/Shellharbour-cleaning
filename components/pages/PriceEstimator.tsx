"use client";

import Link from "next/link";
import { useState } from "react";
import { PROPERTY_TIERS, tierPriceCents, exGstCents, formatAud, formatAudCents, type PropertySize, type TierService } from "@/lib/pricing/rates";
import { GUARANTEE } from "@/content/policy";
import { track } from "@/lib/analytics/events";

const SERVICE_LABELS: Record<TierService, string> = {
  "regular-cleaning": "Regular house clean",
  "deep-cleaning": "Deep clean",
  "end-of-lease-cleaning": "End of lease clean",
};

/** Sizes without a published price are quote only. */
const LARGER = "larger" as const;
type SizeChoice = PropertySize | typeof LARGER;

const SIZE_OPTIONS: { value: SizeChoice; label: string }[] = [
  ...PROPERTY_TIERS.map((t) => ({ value: t.size, label: t.label })),
  { value: LARGER, label: "5+ bedrooms or larger" },
];

const pill = (active: boolean) =>
  `cursor-pointer rounded-full border-2 px-4 py-2 font-semibold ${active ? "border-deep-water bg-deep-water text-paper" : "border-sea-glass text-deep-water"}`;

export function PriceEstimator({ initialService = "regular-cleaning" }: { initialService?: string }) {
  const keys = Object.keys(SERVICE_LABELS) as TierService[];
  const start: TierService = keys.includes(initialService as TierService) ? (initialService as TierService) : "regular-cleaning";
  const [service, setService] = useState<TierService>(start);
  const [size, setSize] = useState<SizeChoice>("2-bed");
  const [shown, setShown] = useState(false);

  const onChange = (fn: () => void) => {
    fn();
    if (!shown) {
      setShown(true);
      track("price_shown", { pageType: "pricing" });
    }
  };

  const incl = size === LARGER ? null : tierPriceCents(service, size);
  const quoteHref = `/contact/?service=${service}&size=${size}`;

  return (
    <div className="mt-8 max-w-xl rounded-card bg-paper p-6 shadow-lift">
      <fieldset>
        <legend className="font-semibold">Service</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {keys.map((key) => (
            <label key={key} className={pill(service === key)}>
              <input type="radio" name="service" value={key} checked={service === key} onChange={() => onChange(() => setService(key))} className="sr-only" />
              {SERVICE_LABELS[key]}
            </label>
          ))}
        </div>
      </fieldset>
      <fieldset className="mt-6">
        <legend className="font-semibold">Property size</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {SIZE_OPTIONS.map((o) => (
            <label key={o.value} className={pill(size === o.value)}>
              <input type="radio" name="size" value={o.value} checked={size === o.value} onChange={() => onChange(() => setSize(o.value))} className="sr-only" />
              {o.label}
            </label>
          ))}
        </div>
      </fieldset>

      <div aria-live="polite">
        {incl === null ? (
          <>
            <p className="mt-6 text-sm font-semibold uppercase tracking-wide text-escarpment">Larger properties</p>
            <p className="font-display text-5xl font-bold text-deep-water" data-testid="price">
              Quote only
            </p>
            <p className="mt-2 text-sm">Homes with more than four bedrooms, or unusual layouts, are quoted individually from your description and photos.</p>
          </>
        ) : (
          <>
            <p className="mt-6 text-sm font-semibold uppercase tracking-wide text-escarpment">Starting price, GST included</p>
            <p className="font-display text-5xl font-bold text-deep-water" data-testid="price">
              From {formatAud(incl)}
            </p>
            <p className="mt-1 text-sm" data-testid="price-ex-gst">
              {formatAudCents(exGstCents(incl))} excluding GST
            </p>
          </>
        )}
      </div>

      <p className="mt-4 text-sm" data-testid="guarantee-note">
        {service === "end-of-lease-cleaning" ? (
          <>
            {GUARANTEE.endOfLeaseShort}:{" "}
            <Link href="/guarantee/" className="text-escarpment underline underline-offset-2">
              read the conditions
            </Link>
            . {GUARANTEE.noBondPromise}
          </>
        ) : service === "regular-cleaning" ? (
          GUARANTEE.regular
        ) : (
          "Deep cleans use our full end of lease checklist. The bond-clean guarantee applies to end of lease cleans only."
        )}
      </p>
      <p className="mt-4 text-sm">We confirm the final quote and scope once we verify the property&apos;s actual size and condition.</p>
      <p className="mt-5">
        <Link href={quoteHref} data-event="quote_started" className="inline-block rounded-control bg-coral px-6 py-3 font-semibold text-paper hover:brightness-95">
          Ask for your quote
        </Link>
      </p>
    </div>
  );
}
