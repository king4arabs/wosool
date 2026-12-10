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

export const glanceSpeakers: GlanceSpeaker[] = [
  {
    slug: "nabil-alnoor",
    nameEn: "Nabil Alnoor Borhanu",
    nameAr: "نبيل النور برهانو",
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

/** Founder panel moderator, as supplied by the owner. No portrait was supplied, so the card shows initials. */
export const glanceModerator = {
  slug: "fouad-alnazawi",
  nameEn: "Mr. Fouad Alnazawi",
  nameAr: "الأستاذ فؤاد النزاوي",
  roleEn: "CEO, Lamarka",
  roleAr: "الرئيس التنفيذي، لاماركا",
  initialsEn: "FA",
  initialsAr: "ف ن",
  xHandle: "fouad99",
}

/** Special thanks for the Misk and EO strategic partnership: names and titles as supplied by the owner. */
export const glanceThanks: { nameEn: string; nameAr: string; roleEn: string; roleAr: string }[] = [
  { nameEn: "Dr. Badr Al-Badr", nameAr: "د. بدر البدر", roleEn: "CEO, Misk Foundation", roleAr: "الرئيس التنفيذي، مؤسسة مسك" },
  { nameEn: "Eng. Sami Al-Jasser", nameAr: "م. سامي الجاسر", roleEn: "CEO, Misk City", roleAr: "الرئيس التنفيذي، مدينة مسك" },
  { nameEn: "Loay Al Alfi", nameAr: "لؤي الألفي", roleEn: "CXO, Misk City", roleAr: "الرئيس التنفيذي للتجربة (CXO)، مدينة مسك" },
]
