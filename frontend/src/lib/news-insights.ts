const insights = [
  {
    en: ["Founders", "Who decides when co-founders disagree?", "Before your next hire, agree on who recommends a candidate, who sets the budget and who makes the final call. Write down which decisions need both founders’ approval, then test the agreement against a real disagreement."],
    ar: ["المؤسسون", "من يحسم القرار عند اختلاف الشركاء؟", "قبل التوظيف المقبل، اتفقوا على من يرشّح المتقدمين، ومن يحدد الميزانية، ومن يحسم الاختيار. دوّنوا القرارات التي تستلزم موافقة جميع المؤسسين، ثم جرّبوا الاتفاق على موقف اختلفتم فيه فعلًا."],
  },
  {
    en: ["Companies", "Does delivery to a new city pay for itself?", "Compare orders by city. Subtract product cost, delivery, payment fees and returns from net sales. Divide the remainder by the number of orders. A city with lower sales can still contribute more per order."],
    ar: ["الشركات", "هل يغطي التوسع إلى مدينة جديدة تكاليف التوصيل؟", "قارن الطلبات حسب المدينة. اطرح تكلفة المنتج والتوصيل ورسوم الدفع وتكاليف المرتجعات من صافي المبيعات، ثم اقسم الباقي على عدد الطلبات. قد تحقق مدينة أقل مبيعًا عائدًا أعلى لكل طلب."],
  },
  {
    en: ["Companies", "Do you need a licence to house your workers?", "In Saudi Arabia, an establishment with 20 or more workers needs a collective housing licence, issued through the Balady platform. Without one it can face violations and lose access to services such as more visa quotas or worker transfers on Qiwa. Check the licence status of any building you rent for staff before you sign."],
    ar: ["الشركات", "هل تحتاج إلى ترخيص لسكن عمالك؟", "في السعودية، تحتاج المنشأة التي يعمل فيها 20 عاملًا أو أكثر إلى ترخيص سكن جماعي يصدر عبر منصة بلدي. ومن دونه قد تتعرض لمخالفات وتُحرم من خدمات مثل زيادة التأشيرات أو نقل خدمات العمال عبر قوى. تحقّق من ترخيص أي مبنى تستأجره لسكن موظفيك قبل التوقيع."],
  },
  {
    en: ["Entrepreneurship", "Would customers pay for the first version?", "Ask a potential customer how they solved the problem last time and what it cost. Offer a small paid pilot with a delivery date and a clear outcome. Record why customers accept or decline before you build more features."],
    ar: ["ريادة الأعمال", "هل سيدفع العملاء مقابل النسخة الأولى؟", "اسأل عميلًا محتملًا كيف عالج المشكلة في المرة الأخيرة وكم كلّفه الحل. اعرض عليه تجربة مدفوعة محدودة بناتج واضح وموعد تسليم محدد. سجّل أسباب القبول والرفض قبل تطوير مزايا إضافية."],
  },
]

export function matchingInsights(query: string, arabic: boolean) {
  const terms = query.trim().toLowerCase().split(/\s+/u)
  return insights.filter(({ en, ar }) => {
    const text = [...en, ...ar].join(" ").toLowerCase()
    return terms.every(term => text.includes(term))
  }).map(item => arabic ? item.ar : item.en)
}
