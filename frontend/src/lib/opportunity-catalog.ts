import catalog from "@/data/opportunities.json";
export type Opportunity = (typeof catalog)[number];
export const opportunityCatalog = catalog;
export const opportunityGroups = ["investment", "vc", "perks"] as const;
/**
 * Directory heading copy. It names real providers from the catalog so visitors
 * can see what is listed before scrolling; the catalog test fails if a named
 * provider leaves the catalog.
 */
export const opportunityIntro = {
  ar: {
    title: "تمويل ومستثمرون ومزايا للشركات الناشئة",
    lead: "تمويل من STV و Impact46، وتعارف مع صناديق جريء سعودية مثل RAED و Merak، وأرصدة وبرامج للشركات الناشئة من مزايا منشآت و NTDP و AWS و Google Cloud. يفتح الأعضاء صفحة التقديم لدى كل جهة من صفحة الفرصة.",
  },
  en: {
    title: "Funding, investors and startup perks",
    lead: "Funding from STV and Impact46, introductions to Saudi venture firms such as RAED and Merak, and startup credits and programs from Monsha’at Mazaya, NTDP, AWS and Google Cloud. Members open each provider’s application page from its listing.",
  },
} as const;
/** Providers named in opportunityIntro: catalog brand text, then how each language writes it. */
export const opportunityIntroProviders = [
  { brand: "STV", group: "investment", ar: "STV", en: "STV" },
  { brand: "Impact46", group: "investment", ar: "Impact46", en: "Impact46" },
  { brand: "RAED Ventures", group: "vc", ar: "RAED", en: "RAED" },
  { brand: "Merak Capital", group: "vc", ar: "Merak", en: "Merak" },
  { brand: "مزايا · منشآت", group: "perks", ar: "مزايا منشآت", en: "Monsha’at Mazaya" },
  { brand: "NTDP", group: "perks", ar: "NTDP", en: "NTDP" },
  { brand: "AWS Activate", group: "perks", ar: "AWS", en: "AWS" },
  { brand: "Google Cloud", group: "perks", ar: "Google Cloud", en: "Google Cloud" },
] as const;
/** Shuffle within each group, preserving the fundraising-first journey. */
export function arrangeOpportunities(
  rows: Opportunity[],
  random = Math.random,
): Opportunity[] {
  return opportunityGroups.flatMap((group) => {
    const items = rows.filter((row) => row.group === group);
    for (let i = items.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [items[i], items[j]] = [items[j], items[i]];
    }
    return items;
  });
}
