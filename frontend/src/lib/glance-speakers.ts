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
