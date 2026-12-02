// Retired public URLs and where they now point. Served as permanent redirects from next.config.ts
// (the CleanerAtDoor convention: a retired page redirects to its nearest live parent, never 404s).
// Imports nothing, so next.config.ts can load it directly.

export type RetiredRoute = { source: string; destination: string; reason: string };

export const RETIRED_ROUTES: RetiredRoute[] = [
  { source: "/services/ndis-cleaning-services/", destination: "/services/", reason: "NDIS cleaning service retired (2026-11-30)" },
  { source: "/wollongong/ndis-cleaning-services/", destination: "/locations/wollongong/", reason: "NDIS cleaning service retired (2026-11-30)" },
  { source: "/blog/does-ndis-cover-cleaning/", destination: "/blog/", reason: "NDIS cleaning service retired (2026-11-30)" },
];
