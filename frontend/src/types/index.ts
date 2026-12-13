export interface Founder {
  directoryCompanies?: { name: string; aliases: string[]; role?: string; primary: boolean }[]
  founderUid?: string
  communityEngagementScore?: number | null
  activationStatus?: "active" | "unclaimed" | "suspended"
  canCommunicate?: boolean
  sourceUrls?: string[]
  sourceReviewedAt?: string
  websiteUrl?: string
  userId?: number
  id: string
  name: string
  slug: string
  tagline: string
  bio: string
  location: string
  sector: string
  stage: string
  avatarUrl: string
  linkedinUrl?: string
  twitterUrl?: string
  position?: string
  countryCode?: string
  companyName: string
  /** Public founder/company names in both languages, for local directory search. */
  searchNames?: string[]
  primaryCompany?: Company
  joinedAt: string
  score: number
  needs: string[]
  offers: string[]
  isVerified: boolean
  isFeatured: boolean
  status?: "active" | "pending" | "rejected" | "suspended"
  skills?: string[]
  createdAt?: string
  updatedAt?: string
}

export interface Company {
  countryCode?: string
  founders?: Founder[]
  id: string
  name: string
  slug: string
  description: string
  logoUrl: string
  sector: string
  stage: string
  location: string
  foundedYear: number
  teamSize: string
  website?: string
  isHiring: boolean
  isFundraising: boolean
  isCollaborating: boolean
  founderIds: string[]
  /** Sourced operating/revenue signal from the reviewed directory. */
  traction?: { text: string; sourceUrl?: string }
  createdAt?: string
  updatedAt?: string
}

export interface Event {
  status?: string
  statusFlow?: string
  registrationDeadline?: string
  id: string
  title: string
  slug: string
  description: string
  date: string
  endDate?: string
  location: string
  city?: string
  type: string
  isVirtual: boolean
  registrationUrl?: string
  maxAttendees?: number
  currentAttendees?: number
  imageUrl?: string
  isPublic: boolean
  tags: string[]
  createdAt?: string
  /** Arabic title, description and location; show through `eventText`. */
  translations?: import("@/lib/event-text").EventTranslations
}

export interface Program {
  id: string
  name: string
  slug: string
  description: string
  category: string
  duration: string
  targetStage: string[]
  applicationDeadline?: string
  cohortSize?: number
  benefits: string[]
  isOpen: boolean
  createdAt?: string
}

export interface Partner {
  id: string
  name: string
  slug: string
  description: string
  logoUrl: string
  website?: string
  type: string
  status: "Confirmed" | "Prospective" | "Ecosystem-Aligned" | "Past Collaborator"
  sector: string
}

export interface Sponsor {
  id: string
  name: string
  slug: string
  description: string
  logoUrl: string
  website?: string
  tier: "Platinum" | "Gold" | "Silver" | "Bronze" | "Community"
  isActive: boolean
}

export interface NewsItem {
  id: string
  title: string
  slug: string
  excerpt: string
  content: string
  category: string
  imageUrl?: string
  imageCredit?: string
  sourceUrl?: string
  sourceName?: string
  companies?: string[]
  /** Market the story is about: saudi | gcc | mena | global. */
  region?: string
  /** Short, numeric takeaways shown as "At a glance". */
  keyFacts?: string[]
  translations?: {
    ar: { title: string; excerpt: string; body: string[]; keyFacts?: string[] }
  }
  publishedAt: string
  author: string
  tags: string[]
}

export interface User {
  registration_step?: "verify" | "profile" | "review" | "active" | null
  email_verified_at?: string | null;
  id: string
  email: string
  name: string
  role?: "member" | "admin" | "moderator"
  roles?: string[]
  roleToken?: "admin" | "founder" | "mentor" | "partner" | "sponsor"
  is_accelerator_applicant?: boolean
  isAdmin?: boolean
  avatarUrl?: string
  founderId?: string
  companyId?: string
  emailVerifiedAt?: string
  createdAt?: string
}

/** Application form submission */
export interface Application {
  id: string
  fullName: string
  email: string
  phone: string
  companyName: string
  sector: string
  stage: string
  motivation: string
  status: "submitted" | "reviewing" | "approved" | "rejected" | "waitlisted" | "request_more_info"
  referenceId: string
  submittedAt: string
}

/** Contact form submission */
export interface ContactMessage {
  name: string
  email: string
  company?: string
  category: "general" | "partnerships" | "sponsorship" | "founder-support" | "media" | "office-hours" | "eoa-coaching" | "eoa-fees" | "eoa-privacy"
  subject: string
  message: string
}

/** Founder match */
export interface Match {
  id: string
  founderId: string
  matchedFounderId: string
  score: number
  reason: string
  status: "suggested" | "accepted" | "declined" | "connected"
  createdAt: string
}

/** Introduction between founders */
export interface Intro {
  id: string
  requesterId: string
  targetId: string
  facilitatorId?: string
  message: string
  status: "requested" | "pending" | "completed" | "declined"
  createdAt: string
}

/** Paginated API response */
export interface PaginatedResponse<T> {
  data: T[]
  meta: {
    current_page?: number
    last_page?: number
    per_page?: number
    total: number
  }
  links: {
    first?: string
    last?: string
    prev: string | null
    next: string | null
  }
}

/** API success response */
export interface ApiResponse<T> {
  data: T
  message?: string
}
