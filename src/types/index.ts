export interface NavLink {
  label: string
  href: string
}

export interface Stat {
  value: string
  suffix?: string
  label: string
}

export interface Service {
  title: string
  description: string
  icon: string
  stats?: Stat[]
}

export interface ProcessStep {
  step: string
  title: string
  description: string
}

export interface Award {
  name: string
  organization: string
  year: number
  description?: string
}

export interface TeamMember {
  name: string
  role: string
  bio: string
  image?: string
  socials?: {
    linkedin?: string
    instagram?: string
  }
}

export interface GalleryItem {
  src: string
  alt: string
  title: string
  description: string
  layout: "full" | "wide" | "standard" | "portrait"
  objectPosition?: string
}

export interface ProjectFact {
  label: string
  value: string
}

export interface Project {
  slug: string
  projectNumber: string
  title: string
  shortTitle: string
  englishTitle: string
  category: string
  academicLabel: string
  year: number
  location: string
  area: string
  secondaryArea?: string
  bridgeLength?: string
  heroSubtitle: string
  shortDescription: string
  fullDescription: string
  conceptTitle: string
  conceptDescription: string
  role: string[]
  software: string[]
  services: string[]
  heroImage: string
  heroAlt: string
  masterplanImage?: string
  masterplanTitle?: string
  masterplanDescription?: string
  masterplanAlt?: string
  facts: ProjectFact[]
  highlights: string[]
  gallery: GalleryItem[]
  media?: {
    type: "video"
    src: string
    poster: string
    title: string
    description: string
  }
  presentationBoard?: {
    src: string
    title: string
    description: string
  }
  pdfFile?: string
  nextProject?: {
    slug: string
    title: string
    thumbnail: string
  }
}