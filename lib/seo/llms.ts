// llms.txt (optional; ignored by Google Search, may help other AI systems). Generated from content data.
import { SITE, siteUrl } from "@/config/site";
import { POSTS } from "@/content/blog";
import { factsList } from "@/content/facts";
import { SERVICES } from "@/content/services";

export function buildLlmsTxt(): string {
  const base = siteUrl();
  const lines = [
    `# ${SITE.name}`,
    "",
    `> ${SITE.name} is a cleaning business serving Shellharbour, Kiama, Dapto and Wollongong in the Illawarra region of NSW, Australia, with published starting prices and a conditional bond-clean guarantee on end of lease cleans.`,
    "",
    "## Key facts",
    ...factsList().map((f) => `- ${f.label}: ${f.value}`),
    "",
    "## Main pages",
    `- [Business facts](${base}/facts/): Verified facts about ${SITE.name}`,
    `- [Home](${base}/): House cleaning in Shellharbour, Kiama, Dapto and Wollongong`,
    `- [Prices](${base}/pricing/): Starting prices by property size, GST included and excluded`,
    `- [Bond-clean guarantee](${base}/guarantee/): Conditions of the end of lease guarantee`,
    ...SITE.hubs.map((h) => `- [Cleaners in ${h.name}](${base}${h.path}): ${SITE.name} services and suburbs in ${h.name}`),
    "",
    "## Services",
    ...SERVICES.map((s) => `- [${s.name}](${base}/services/${s.slug}/): ${s.price}`),
    "",
    "## Guides",
    ...POSTS.map((p) => `- [${p.h1}](${base}/blog/${p.slug}/): ${p.answer}`),
    "",
  ];
  return lines.join("\n");
}
