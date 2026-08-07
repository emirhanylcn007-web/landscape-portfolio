"use client"

import { upload } from "@vercel/blob/client"
import {
  isBlobUrl,
  mediaPathname,
  MEDIA_KIND_CONFIG,
  type MediaKind,
} from "@/lib/admin/media"

export interface UploadResult {
  url: string
}

export async function uploadBlob(
  kind: MediaKind,
  file: File,
  onProgress?: (percentage: number) => void
): Promise<string> {
  const config = MEDIA_KIND_CONFIG[kind]
  const blob = await upload(mediaPathname(kind, file.name), file, {
    access: "public",
    handleUploadUrl: "/api/admin/uploads/token",
    clientPayload: kind,
    multipart: config.multipart,
    onUploadProgress: ({ percentage }) => onProgress?.(percentage),
  })
  return blob.url
}

export async function deleteBlob(url: string): Promise<void> {
  if (!isBlobUrl(url)) return
  const response = await fetch("/api/admin/uploads/token", {
    method: "DELETE",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ url }),
  })
  if (!response.ok) {
    throw new Error("Failed to delete uploaded file.")
  }
}

export function validateFile(kind: MediaKind, file: File): string | null {
  const config = MEDIA_KIND_CONFIG[kind]
  if (!config.accept.includes(file.type)) {
    return `Unsupported file type "${file.type || "unknown"}" for a ${config.label.toLowerCase()}.`
  }
  if (file.size > config.maxSizeMB * 1024 * 1024) {
    return `File is larger than the ${config.maxSizeMB} MB limit for ${config.label.toLowerCase()}s.`
  }
  return null
}
