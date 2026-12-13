const categoryLabels: Record<string, { ar: string; en: string }> = {
  funding: { ar: "تمويل", en: "Funding" },
  ecosystem: { ar: "المنظومة والتقارير", en: "Ecosystem & reports" },
  "m&a": { ar: "استحواذات", en: "M&A" },
  product: { ar: "منتجات", en: "Product" },
  regulation: { ar: "تنظيمات", en: "Regulation" },
}

export function categoryLabel(category: string, locale: string) {
  const label = categoryLabels[category.toLocaleLowerCase()]
  return label ? label[locale === "ar" ? "ar" : "en"] : category
}
