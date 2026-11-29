// Quote, scope and guarantee wording shared by every priced page. Change it here only.
// Guarantee conditions are the existing published ones; they now apply to End of Lease only.

/** Customer-facing quote promise, shown on every priced page (agreed wording, do not edit). */
export const QUOTE_PROMISE =
  "We quote upfront, keep our prices firm and stand by our cleaning standards. Your initial quote is based on the property description and photos you provide. We confirm the final quote and scope once we verify the property’s actual size and condition. There are no extra charges for work within the agreed scope. If you request work outside that scope, we’ll quote it separately and get your approval before starting.";

/** Prices are starting prices, not fixed totals. */
export const STARTING_PRICE_NOTE = "Prices shown are starting prices, GST included. Larger or unusual properties are quoted individually.";

export const GUARANTEE = {
  /** Conditional bond-clean guarantee: End of Lease only, existing conditions unchanged. */
  endOfLease:
    "End of lease cleans carry our bond-clean guarantee. If an item on the end of lease checklist was missed, send photos within 24 hours of the clean. We reply within 48 hours and re-clean those areas at no cost, and if you are still unhappy after the re-clean, we refund the clean in full within 15 days.",
  /** The bond itself is never promised. */
  noBondPromise: "We cannot promise the return of your bond: that decision rests with your landlord or property manager.",
  endOfLeaseShort: "Bond-clean guarantee on end of lease cleans, conditions apply",
  regular: "Regular house cleaning has no re-clean guarantee.",
  consumerLaw: "Nothing on this site limits your rights under the Australian Consumer Law.",
} as const;
