import catalog from "@/data/opportunities.json";
export type Opportunity = (typeof catalog)[number];
export const opportunityCatalog = catalog;
export const opportunityGroups = ["investment", "vc", "perks"] as const;
/** Directory heading copy: one short line, no provider names (owner request, 12 Dec 2026). */
export const opportunityIntro = {
  ar: {
    title: "تمويل ومستثمرون ومزايا للشركات الناشئة",
    lead: "فرص داعمة لمنظومة ريادة الأعمال.",
  },
  en: {
    title: "Funding, investors and startup perks",
    lead: "Supportive opportunities for the entrepreneurship ecosystem.",
  },
} as const;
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
