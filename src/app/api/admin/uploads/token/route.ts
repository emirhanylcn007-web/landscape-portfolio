import { del } from "@vercel/blob"
import { handleUpload } from "@vercel/blob/client"
import { NextRequest, NextResponse } from "next/server"
import { isAdmin } from "@/lib/auth"
import { isBlobUrl, isMediaKind, MEDIA_KIND_CONFIG } from "@/lib/admin/media"

function blobNotConfigured() {
  return NextResponse.json(
    { error: "Blob storage is not configured. Add BLOB_READ_WRITE_TOKEN." },
    { status: 503 }
  )
}

export async function POST(request: NextRequest) {
  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    return blobNotConfigured()
  }

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 })
  }

  if (typeof body !== "object" || body === null) {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 })
  }

  const { type } = body as { type?: unknown }
  if (type !== "blob.generate-client-token" && type !== "blob.upload-completed") {
    return NextResponse.json({ error: "Invalid upload event type." }, { status: 400 })
  }

  // Token issuance is a browser request that carries the admin session cookie.
  // The upload-completed event is a signed server-to-server callback from Vercel
  // Blob and is verified via the write token by handleUpload, so it must NOT be
  // gated on the session cookie.
  if (type === "blob.generate-client-token" && !(await isAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  try {
    const jsonResponse = await handleUpload({
      body: body as Parameters<typeof handleUpload>[0]["body"],
      request,
      token: process.env.BLOB_READ_WRITE_TOKEN,
      onBeforeGenerateToken: async (_pathname, clientPayload) => {
        const kind = isMediaKind(clientPayload) ? clientPayload : "image"
        const config = MEDIA_KIND_CONFIG[kind]
        return {
          allowedContentTypes: config.accept,
          maximumSizeInBytes: config.maxSizeMB * 1024 * 1024,
          addRandomSuffix: true,
          validUntil: Date.now() + 60 * 60 * 1000,
          tokenPayload: kind,
        }
      },
    })
    return NextResponse.json(jsonResponse)
  } catch (error) {
    const message = error instanceof Error ? error.message : "Upload failed."
    return NextResponse.json({ error: message }, { status: 400 })
  }
}

export async function DELETE(request: NextRequest) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }
  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    return blobNotConfigured()
  }

  let body: { url?: unknown }
  try {
    body = (await request.json()) as { url?: unknown }
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 })
  }

  const url = typeof body?.url === "string" ? body.url : ""
  if (!url || !isBlobUrl(url)) {
    return NextResponse.json({ error: "Invalid blob URL." }, { status: 400 })
  }

  try {
    await del(url, { token: process.env.BLOB_READ_WRITE_TOKEN })
    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json({ error: "Failed to delete file." }, { status: 500 })
  }
}
