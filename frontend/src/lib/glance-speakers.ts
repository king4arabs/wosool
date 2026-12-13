// EO Riyadh at a Glance founder panel speakers (19 December 2026), as supplied by the owner.
export type GlanceSpeaker = {
  slug: string
  nameEn: string
  nameAr: string
  roleEn: string
  roleAr: string
  image: string
  xHandle: string
}

export function glanceSpeakerXLabel(speaker: GlanceSpeaker, ar: boolean) {
  return `@${speaker.xHandle}${ar ? "، " : ", "}${ar ? `${speaker.nameAr} على X` : `${speaker.nameEn} on X`}`
}

export const glanceSpeakers: GlanceSpeaker[] = [
  {
    slug: "nabil-alnoor",
    nameEn: "Mr. Nabil Alnoor Borhanu",
    nameAr: "الأستاذ نبيل النور برهانو",
    roleEn: "Founder of Graphene Ventures",
    roleAr: "مؤسس Graphene Ventures",
    image: "/events/wow-2026/speakers/nabil-alnoor.webp",
    xHandle: "NabilAlnoor",
  },
  {
    slug: "meshari-alwashmi",
    nameEn: "Dr. Meshari F. Alwashmi",
    nameAr: "د. مشاري الوشمي",
    roleEn: "Founder of AmplifAI Health",
    roleAr: "مؤسس AmplifAI Health",
    image: "/events/wow-2026/speakers/meshari-alwashmi.webp",
    xHandle: "MeshariAlwashmi",
  },
]

/** Founder panel moderator and portrait, as supplied by the owner. */
export const glanceModerator = {
  slug: "fouad-alnazawi",
  nameEn: "Mr. Fouad Alnazawi",
  nameAr: "الأستاذ فؤاد النزاوي",
  roleEn: "Founder, Lamarka",
  roleAr: "مؤسس، لاماركا",
  image: "/events/wow-2026/speakers/fouad-alnazawi.webp",
  xHandle: "fouad99",
}

/** Special thanks for the Misk and EO strategic partnership: names and titles as supplied by the owner. */
export const glanceThanks: { nameEn: string; nameAr: string; roleEn: string; roleAr: string; image: string }[] = [
  { nameEn: "Mr. Sami Al-Jasser", nameAr: "الأستاذ سامي الجاسر", roleEn: "CEO, Misk City", roleAr: "الرئيس التنفيذي، مدينة مسك", image: "/events/wow-2026/speakers/sami-al-jasser.webp" },
  { nameEn: "Mr. Loay Al Alfi", nameAr: "الأستاذ لؤي الألفي", roleEn: "CXO, Misk City", roleAr: "الرئيس التنفيذي للتجربة (CXO)، مدينة مسك", image: "/events/wow-2026/speakers/loay-al-alfi.webp" },
]

/** Founder discussion panel label and title; English and Arabic wording confirmed by the owner. */
export const glancePanel = {
  labelEn: "Special discussion panel",
  labelAr: "جلسة حوارية خاصة",
  titleEn: "From First Break to Breakthrough: Who Opened the Door?",
  titleAr: "من الفرصة الأولى إلى الإنجاز: من فتح الباب؟",
  subtitleEn: "Founders from the power of community to win the first customer and reach the next market",
  subtitleAr: "مؤسسون من قوة المجتمع إلى كسب العميل الأول والوصول إلى السوق التالية",
}

/**
 * Short talks, as supplied by the owner. Portraits and name spellings come from the EO Riyadh board
 * record (`eoa-board-2026-27.json`, shown at /eoa/leadership#board); a speaker who is not on the board
 * uses an owner-supplied portrait, or initials when none is supplied. Arabic names without a board record are transliterations.
 */
export type GlanceShortTalk = {
  slug: string
  topicEn: string
  topicAr: string
  nameEn: string
  nameAr: string
  roleEn: string
  roleAr: string
  image: string | null
  initials: string
}

export const glanceShortTalks: GlanceShortTalk[] = [
  { slug: "musaad-alkadi", topicEn: "About EO Riyadh", topicAr: "عن EO الرياض", nameEn: "Musaad Alkadi", nameAr: "مساعد القاضي", roleEn: "Partner, Graphene Ventures · President, EO Riyadh", roleAr: "شريك، Graphene Ventures · رئيس EO الرياض", image: "/eoa/board/musaad-alkadi.webp", initials: "MA" },
  { slug: "mohammed-alsolami", topicEn: "About EO Riyadh Accelerator", topicAr: "عن مسرّعة EO الرياض", nameEn: "Mohammed Alsolami", nameAr: "محمد السلمي", roleEn: "Founder, RABEH", roleAr: "مؤسس رابح", image: "/eoa/board/mohammed-alsolami.webp", initials: "MA" },
  { slug: "aiman-said", topicEn: "About the EO experience", topicAr: "عن تجربة EO", nameEn: "Aiman Said", nameAr: "أيمن سعيد", roleEn: "Partner, KPMG", roleAr: "شريك، KPMG", image: "/events/wow-2026/speakers/aiman-said.webp", initials: "AS" },
  { slug: "mohamed-balsharaf", topicEn: "About EO partnerships", topicAr: "عن شراكات EO", nameEn: "Mohamed Balsharaf", nameAr: "محمد بالشرف", roleEn: "Founder, Nawel", roleAr: "مؤسس ناول", image: "/eoa/board/mohamed-balsharaf.webp", initials: "MB" },
  { slug: "abdelrahman-al-kuhaymi", topicEn: "About the EO Saudi Summit", topicAr: "عن قمة EO السعودية", nameEn: "Abdelrahman Al Kuhaymi", nameAr: "عبدالرحمن الكحيمي", roleEn: "Founder, Healing Village", roleAr: "مؤسس Healing Village", image: "/eoa/board/abdelrahman-al-kuhaymi.webp", initials: "AK" },
  { slug: "suhail-tarabulsi", topicEn: "About EO Learning", topicAr: "عن التعلّم في EO", nameEn: "Suhail Tarabulsi", nameAr: "سهيل طرابلسي", roleEn: "Founder, Delta", roleAr: "مؤسس دلتا", image: "/eoa/board/suhail-tarabulsi.webp", initials: "ST" },
]

/** Host sponsor shown under the special thanks; name, English and Arabic labels and logo as supplied by the owner. */
export const glanceHostPartner = {
  nameEn: "Misk City",
  nameAr: "مدينة مسك",
  roleEn: "Host Sponsor",
  roleAr: "الشريك المستضيف",
  logo: "/events/wow-2026/partners/misk-city-full.png",
  logoWidth: 458,
  logoHeight: 110,
  logoAltEn: "Mohammed Bin Salman Nonprofit City (Misk City) logo",
  logoAltAr: "شعار مدينة محمد بن سلمان غير الربحية (مدينة مسك)",
}
