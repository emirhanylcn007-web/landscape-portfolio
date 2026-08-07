import type { GalleryItem, ProjectFact } from "@/types"
import type { AdminProject, ProjectStatus } from "@/lib/stores/types"

export const LIMITS = {
  title: 200,
  slug: 120,
  short: 160,
  description: 6000,
  heroSubtitle: 400,
  listItem: 120,
  tag: 40,
} as const

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/
const URL_PATTERN = /^(\/|https?:\/\/)/
const LAYOUTS: GalleryItem["layout"][] = ["full", "wide", "standard", "portrait"]

export function cleanString(value: unknown, max = 500): string {
  if (typeof value !== "string") return ""
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .replace(/\r\n?/g, "\n")
    .trim()
    .slice(0, max)
}

export function cleanList(value: unknown, maxItems = 40, maxLen = 120): string[] {
  if (!Array.isArray(value)) return []
  const seen = new Set<string>()
  const out: string[] = []
  for (const item of value) {
    const s = cleanString(item, maxLen)
    if (!s || seen.has(s)) continue
    seen.add(s)
    out.push(s)
    if (out.length >= maxItems) break
  }
  return out
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, LIMITS.slug)
}

export function isSlug(value: string): boolean {
  return SLUG_PATTERN.test(value)
}

export function isAssetUrl(value: string): boolean {
  return URL_PATTERN.test(value)
}

export interface ProjectInput {
  [key: string]: unknown
}

export type ProjectValidationResult =
  | { ok: true; data: Partial<AdminProject> }
  | { ok: false; errors: Record<string, string> }

function parseYear(value: unknown): number | null {
  const n = typeof value === "number" ? value : Number(value)
  if (!Number.isInteger(n) || n < 1900 || n > 2100) return null
  return n
}

function parseFacts(value: unknown): ProjectFact[] {
  if (!Array.isArray(value)) return []
  const out: ProjectFact[] = []
  for (const item of value) {
    if (typeof item !== "object" || item === null) continue
    const record = item as Record<string, unknown>
    const label = cleanString(record.label, 80)
    const val = cleanString(record.value, 160)
    if (!label || !val) continue
    out.push({ label, value: val })
    if (out.length >= 30) break
  }
  return out
}

function parseGallery(value: unknown): GalleryItem[] {
  if (!Array.isArray(value)) return []
  const out: GalleryItem[] = []
  for (const item of value) {
    if (typeof item !== "object" || item === null) continue
    const record = item as Record<string, unknown>
    const src = cleanString(record.src, 500)
    if (!src || !isAssetUrl(src)) continue
    const layout =
      typeof record.layout === "string" &&
      (LAYOUTS as string[]).includes(record.layout)
        ? (record.layout as GalleryItem["layout"])
        : "standard"
    out.push({
      src,
      alt: cleanString(record.alt, 300),
      title: cleanString(record.title, 200),
      description: cleanString(record.description, 2000),
      layout,
    })
    if (out.length >= 60) break
  }
  return out
}

export function validateProjectInput(raw: unknown): ProjectValidationResult {
  if (typeof raw !== "object" || raw === null || Array.isArray(raw)) {
    return { ok: false, errors: { form: "Invalid request body." } }
  }
  const body = raw as ProjectInput
  const errors: Record<string, string> = {}

  const title = cleanString(body.title, LIMITS.title)
  const category = cleanString(body.category, LIMITS.short)
  const location = cleanString(body.location, LIMITS.short)
  const shortDescription = cleanString(body.shortDescription, 1200)
  const heroImage = cleanString(body.heroImage, 500)
  const year = parseYear(body.year)

  if (!title) errors.title = "Title is required."
  if (!category) errors.category = "Category is required."
  if (!location) errors.location = "Location is required."
  if (!shortDescription) errors.shortDescription = "Short description is required."
  if (!heroImage) errors.heroImage = "Cover image is required."
  else if (!isAssetUrl(heroImage)) errors.heroImage = "Cover image must be a path or URL."
  if (year === null) errors.year = "A valid year is required."

  let slug = cleanString(body.slug, LIMITS.slug)
  if (slug) {
    if (!isSlug(slug)) errors.slug = "Slug may only contain lowercase letters, numbers and dashes."
  } else {
    slug = slugify(title)
    if (!slug) errors.slug = "A slug is required (or derive it from the title)."
  }

  const status: ProjectStatus =
    body.status === "draft" || body.status === "published" ? body.status : "published"

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors }
  }

  const mediaRaw =
    typeof body.media === "object" && body.media !== null
      ? (body.media as Record<string, unknown>)
      : null
  const mediaSrc = mediaRaw ? cleanString(mediaRaw.src, 500) : ""

  const presentationRaw =
    typeof body.presentationBoard === "object" && body.presentationBoard !== null
      ? (body.presentationBoard as Record<string, unknown>)
      : null
  const presentationSrc = presentationRaw ? cleanString(presentationRaw.src, 500) : ""

  const data: Partial<AdminProject> = {
    slug,
    status,
    title,
    category,
    location,
    shortDescription,
    year: year as number,
    heroImage,
    heroAlt: cleanString(body.heroAlt, 400),
    projectNumber: cleanString(body.projectNumber, 20) || "",
    shortTitle: cleanString(body.shortTitle, LIMITS.title) || title,
    englishTitle: cleanString(body.englishTitle, LIMITS.title),
    academicLabel: cleanString(body.academicLabel, LIMITS.short),
    area: cleanString(body.area, 160),
    heroSubtitle: cleanString(body.heroSubtitle, LIMITS.heroSubtitle),
    fullDescription: cleanString(body.fullDescription, LIMITS.description),
    conceptTitle: cleanString(body.conceptTitle, 200) || "Concept",
    conceptDescription: cleanString(body.conceptDescription, LIMITS.description),
    role: cleanList(body.role, 30),
    software: cleanList(body.software, 30),
    services: cleanList(body.services, 30),
    highlights: cleanList(body.highlights, 60, 800),
    tags: cleanList(body.tags, 20, LIMITS.tag),
    facts: parseFacts(body.facts),
    gallery: parseGallery(body.gallery),
    masterplanImage: cleanString(body.masterplanImage, 500),
    masterplanTitle: cleanString(body.masterplanTitle, 200),
    masterplanDescription: cleanString(body.masterplanDescription, 2000),
    masterplanAlt: cleanString(body.masterplanAlt, 400),
    pdfFile: cleanString(body.pdfFile, 500),
  }

  if (mediaSrc) {
    if (!isAssetUrl(mediaSrc)) {
      errors.media = "Video source must be a path or URL."
    } else {
      data.media = {
        type: "video",
        src: mediaSrc,
        poster: cleanString(mediaRaw?.poster, 500),
        title: cleanString(mediaRaw?.title, 200) || "Project Video",
        description: cleanString(mediaRaw?.description, 2000),
      }
    }
  } else {
    data.media = undefined
  }

  if (presentationSrc) {
    if (!isAssetUrl(presentationSrc)) {
      errors.presentationBoard = "Presentation board source must be a path or URL."
    } else {
      data.presentationBoard = {
        src: presentationSrc,
        title: cleanString(presentationRaw?.title, 200) || "Presentation Board",
        description: cleanString(presentationRaw?.description, 2000),
      }
    }
  } else {
    data.presentationBoard = undefined
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors }
  }

  return { ok: true, data }
}
