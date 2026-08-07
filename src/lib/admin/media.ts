export type MediaKind = "image" | "video" | "pdf"

export interface MediaKindConfig {
  label: string
  accept: string[]
  maxSizeMB: number
  multipart: boolean
}

export const MEDIA_KIND_CONFIG: Record<MediaKind, MediaKindConfig> = {
  image: {
    label: "Image",
    accept: ["image/jpeg", "image/png", "image/webp", "image/gif", "image/avif", "image/svg+xml"],
    maxSizeMB: 10,
    multipart: false,
  },
  video: {
    label: "Video",
    accept: ["video/mp4", "video/webm", "video/quicktime", "video/x-m4v"],
    maxSizeMB: 100,
    multipart: true,
  },
  pdf: {
    label: "PDF",
    accept: ["application/pdf"],
    maxSizeMB: 20,
    multipart: false,
  },
}

const BLOB_HOST_SUFFIX = ".public.blob.vercel-storage.com"

export function isBlobUrl(value: string): boolean {
  try {
    return new URL(value).hostname.endsWith(BLOB_HOST_SUFFIX)
  } catch {
    return false
  }
}

export function isMediaKind(value: unknown): value is MediaKind {
  return value === "image" || value === "video" || value === "pdf"
}

export function sanitizeFileName(name: string): string {
  const base = name
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z0-9._-]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^[._-]+|[._-]+$/g, "")
  return base || "file"
}

export function mediaPathname(kind: MediaKind, fileName: string): string {
  const safe = sanitizeFileName(fileName)
  const ext = safe.includes(".") ? safe.split(".").pop() : ""
  const stamp = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
  const name = ext ? safe.replace(/\.[^.]*$/, "") : safe
  const pathname = `portfolio/${kind}/${stamp}-${name}`
  return ext ? `${pathname}.${ext}` : pathname
}

export function formatFileSize(bytes: number): string {
  if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
  if (bytes >= 1024) return `${(bytes / 1024).toFixed(0)} KB`
  return `${bytes} B`
}
