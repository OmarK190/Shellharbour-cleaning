// Locations hub + four hub pages v1 (PRD FR15–FR16). Suburb lists from docs/research/suburbs.md;
// postcodes are planning values pending Nominatim verification (Story 4.1), so v1 lists names only.
import { PRICE_TEXT as P } from "@/lib/pricing/rates";
import type { HubSlug } from "@/config/site";

const regular = P.regularFrom;
const minimum = P.airbnbFrom;
const eol = `${P.eolFrom}–${P.eolTop}`;

export type HubContent = {
  slug: HubSlug;
  name: string;
  title: string; // ≤ 60
  description: string; // ≤ 155
  h1: string;
  intro: string;
  local: string;
  suburbs: string[];
  services: string[]; // service slugs to feature
  faqs: { q: string; a: string }[];
};

export const HUBS: HubContent[] = [
  {
    slug: "shellharbour",
    name: "Shellharbour",
    title: "Cleaners Shellharbour | House & End of Lease Cleaning",
    description: `House, end of lease, deep and new build cleaning across Shellharbour City, from Shell Cove to Albion Park. Regular cleans from ${regular}, GST included.`,
    h1: "House cleaning Shellharbour",
    intro: `Shellharbour Cleaning cleans homes, rentals and holiday lets across Shellharbour City, including Shell Cove, Albion Park, Oak Flats, Warilla and Lake Illawarra. Regular cleaning starts from ${regular} a visit and end of lease cleans from ${P.eolFrom}, priced by property size, and end of lease cleans carry our conditional bond-clean guarantee.`,
    local: "Shellharbour City mixes established family homes in Warilla, Barrack Heights and Oak Flats with newer estates in Shell Cove, Calderwood and Tullimbar, so Shellharbour Cleaning offers everything from move-in cleans in brand-new houses to end of lease cleans in long-held rentals, plus holiday-let turnovers around Shellharbour Village and the Shell Cove marina.",
    suburbs: ["Shell Cove", "Shellharbour Village", "Shellharbour City Centre", "Flinders", "Oak Flats", "Blackbutt", "Dunmore", "Albion Park", "Albion Park Rail", "Calderwood", "Tullimbar", "Croom", "Warilla", "Barrack Heights", "Barrack Point", "Lake Illawarra", "Mount Warrigal", "Windang"],
    services: ["regular-cleaning", "end-of-lease-cleaning", "deep-cleaning", "carpet-steam-cleaning", "new-build-cleaning", "airbnb-cleaning"],
    faqs: [
      { q: "Do you charge travel to Shell Cove or Albion Park?", a: "No. There is no travel loading anywhere in Shellharbour City." },
      { q: "Can you clean a new build before we move in?", a: `Yes. New build cleaning is ${P.perSqm} per m² of covered building area, with window cleaning and pressure washing included; homeowners can also book a deep clean from ${P.deepFrom}.` },
      { q: "Can I get a same-week clean?", a: "Contact us with your property details and preferred day, and we confirm availability with your quote." },
    ],
  },
  {
    slug: "kiama",
    name: "Kiama",
    title: "Cleaners Kiama | House, Bond & Holiday-Let Cleaning",
    description: `House, end of lease and holiday-let cleaning in Kiama, Gerringong, Jamberoo and Kiama Downs. Turnovers from ${minimum}, linen $30 a bedroom. GST included.`,
    h1: "House cleaning Kiama",
    intro: `Shellharbour Cleaning cleans homes and holiday lets throughout Kiama Municipality, from Kiama Downs and Minnamurra to Jamberoo, Gerringong and Gerroa. Regular cleans start from ${regular} a visit, holiday-let turnovers start at ${minimum} with linen changed for $30 a bedroom, and end of lease cleans start from ${P.eolFrom}.`,
    local: "Kiama Municipality has a large share of holiday homes along the coast between Kiama and Gerroa, so Shellharbour Cleaning offers turnover cleans timed between guest check-out and check-in, alongside regular cleaning for permanent residents in Kiama Heights, Bombo and Jamberoo and bond cleans for tenants moving on.",
    suburbs: ["Kiama", "Kiama Downs", "Kiama Heights", "Bombo", "Minnamurra", "Jamberoo", "Gerringong", "Gerroa"],
    services: ["airbnb-cleaning", "regular-cleaning", "end-of-lease-cleaning", "deep-cleaning", "carpet-steam-cleaning"],
    faqs: [
      { q: "Can you turn over a holiday let between guests?", a: `Yes. Turnovers start at ${minimum}, linen is $30 a bedroom, and an urgent slot outside 9 am–9 pm is $50 extra.` },
      { q: "Do you clean in Gerringong and Gerroa?", a: "Yes, at the same published prices as the rest of Kiama Municipality, with no travel loading." },
      { q: "Do you supply linen?", a: "We change the linen you provide for $30 a bedroom." },
    ],
  },
  {
    slug: "dapto",
    name: "Dapto",
    title: "Cleaners Dapto | House, End of Lease & Move-In Cleaning",
    description: `House, end of lease and new build cleaning in Dapto, Horsley, Kanahooka and West Dapto. End of lease ${eol} by property size, GST included.`,
    h1: "House cleaning Dapto",
    intro: `Shellharbour Cleaning cleans homes across the Dapto district, including Horsley, Kanahooka, Koonawarra, Brownsville, Penrose and Haywards Bay. Regular cleaning starts from ${regular} a visit, end of lease cleaning costs ${eol} by property size, and end of lease cleans carry our conditional bond-clean guarantee.`,
    local: "The Dapto district is growing quickly as the West Dapto release area adds new streets around Wongawilli, Avondale and Yallah, so Shellharbour Cleaning offers new build cleaning for developers and move-in deep cleans that clear builders' dust from new homes, alongside regular fortnightly cleaning for established houses in Koonawarra, Kanahooka and Horsley.",
    suburbs: ["Dapto", "Horsley", "Kanahooka", "Koonawarra", "Brownsville", "Penrose", "Avondale", "Huntley", "Haywards Bay", "Yallah", "Wongawilli", "Marshall Mount"],
    services: ["regular-cleaning", "deep-cleaning", "end-of-lease-cleaning", "carpet-steam-cleaning", "new-build-cleaning"],
    faqs: [
      { q: "Do you cover the new West Dapto estates?", a: "Yes, including the newer streets around Wongawilli, Avondale and Yallah." },
      { q: "How much is a move-in clean in Dapto?", a: `Book a deep clean, from ${P.deepFrom}, priced by property size.` },
      { q: "Do you clean new builds for developers in West Dapto?", a: `Yes, at ${P.perSqm} per m² of covered building area, with window cleaning and pressure washing at the front, back and sides included.` },
    ],
  },
  {
    slug: "wollongong",
    name: "Wollongong",
    title: "Cleaners Wollongong | House & End of Lease Cleaning",
    description: `House, end of lease, carpet and office cleaning in Wollongong, from Thirroul to Port Kembla. Regular cleans from ${regular}, end of lease ${eol}, incl. GST.`,
    h1: "House cleaning Wollongong",
    intro: `Shellharbour Cleaning cleans homes, units and small offices across Wollongong, from Thirroul, Corrimal and Fairy Meadow through Figtree and Unanderra to Warrawong and Port Kembla. Regular cleaning starts from ${regular} a visit, end of lease cleans cost ${eol} by property size, and carpet steam cleaning is ${P.carpet1to3} a room for 1–3 rooms.`,
    local: "Wollongong has a large rental market around the CBD, North Wollongong, Gwynneville and Keiraville near the University of Wollongong, so Shellharbour Cleaning offers end of lease cleans priced by property size that suit student moves at the end of each semester, alongside regular cleaning for family homes in the northern suburbs and office cleaning in the city centre.",
    suburbs: ["Wollongong", "North Wollongong", "West Wollongong", "Gwynneville", "Keiraville", "Mount Keira", "Mount Saint Thomas", "Coniston", "Mangerton", "Fairy Meadow", "Balgownie", "Mount Ousley", "Towradgi", "Corrimal", "East Corrimal", "Bellambi", "Russell Vale", "Woonona", "Bulli", "Thirroul", "Austinmer", "Coledale", "Figtree", "Unanderra", "Farmborough Heights", "Cordeaux Heights", "Mount Kembla", "Kembla Grange", "Port Kembla", "Warrawong", "Cringila", "Lake Heights", "Primbee", "Berkeley"],
    services: ["end-of-lease-cleaning", "regular-cleaning", "carpet-steam-cleaning", "office-cleaning", "pressure-washing"],
    faqs: [
      { q: "Do you clean units near the University of Wollongong?", a: "Yes, including end of lease cleans for students in Gwynneville, Keiraville and North Wollongong." },
      { q: "Do you clean offices in the Wollongong CBD?", a: "Yes. Office cleaning is quoted per site after we see the space." },
      { q: "Is Dapto covered by the Wollongong page?", a: "Dapto and the 2530 district have their own page, with the same published prices." },
    ],
  },
];

export function getHub(slug: string): HubContent {
  const h = HUBS.find((x) => x.slug === slug);
  if (!h) throw new Error(`Unknown hub: ${slug}`);
  return h;
}
