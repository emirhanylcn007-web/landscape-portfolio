import { NextRequest, NextResponse } from "next/server"
import { del } from "@vercel/blob"
import { isAdmin } from "@/lib/auth"
import { isKVConfigured } from "@/lib/kv"
import { validateProjectInput } from "@/lib/admin/validation"
import { isBlobUrl } from "@/lib/admin/media"
import {
  deleteProject,
  DuplicateSlugError,
  getAdminProjectBySlug,
  updateProject,
} from "@/lib/stores/projects-store"
import type { AdminProject } from "@/lib/stores/types"

function storageNotConfigured() {
  return NextResponse.json(
    {
      error:
        "Storage is not configured. Add KV_REST_API_URL and KV_REST_API_TOKEN to enable editing.",
    },
    { status: 503 }
  )
}

function projectBlobUrls(project: AdminProject): string[] {
  const urls: string[] = []
  const push = (value: string | undefined) => {
    if (value && isBlobUrl(value)) urls.push(value)
  }
  push(project.heroImage)
  push(project.masterplanImage)
  push(project.pdfFile)
  push(project.media?.src)
  push(project.media?.poster)
  push(project.presentationBoard?.src)
  for (const item of project.gallery ?? []) push(item.src)
  return urls
}

async function deleteProjectBlobs(project: AdminProject): Promise<void> {
  const token = process.env.BLOB_READ_WRITE_TOKEN
  if (!token) return
  const urls = projectBlobUrls(project)
  for (const url of urls) {
    try {
      await del(url, { token })
    } catch (error) {
      console.error(`[admin] Failed to delete blob for deleted project`, { url, error })
    }
  }
}

interface RouteContext {
  params: Promise<{ slug: string }>
}

export async function GET(_request: NextRequest, context: RouteContext) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }
  const { slug } = await context.params
  const project = await getAdminProjectBySlug(slug)
  if (!project) {
    return NextResponse.json({ error: "Not found." }, { status: 404 })
  }
  return NextResponse.json({ project })
}

export async function PATCH(request: NextRequest, context: RouteContext) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }
  if (!isKVConfigured()) {
    return storageNotConfigured()
  }
  const { slug } = await context.params

  let raw: unknown
  try {
    raw = await request.json()
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 })
  }

  const result = validateProjectInput(raw)
  if (!result.ok) {
    return NextResponse.json(
      { error: "Validation failed.", fields: result.errors },
      { status: 400 }
    )
  }

  try {
    const project = await updateProject(slug, result.data)
    if (!project) {
      return NextResponse.json({ error: "Not found." }, { status: 404 })
    }
    return NextResponse.json({ project })
  } catch (error) {
    if (error instanceof DuplicateSlugError) {
      return NextResponse.json({ error: error.message }, { status: 409 })
    }
    return NextResponse.json(
      { error: "Failed to update project." },
      { status: 500 }
    )
  }
}

export async function DELETE(_request: NextRequest, context: RouteContext) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }
  if (!isKVConfigured()) {
    return storageNotConfigured()
  }
  const { slug } = await context.params
  try {
    const project = await getAdminProjectBySlug(slug)
    const deleted = await deleteProject(slug)
    if (!deleted) {
      return NextResponse.json({ error: "Not found." }, { status: 404 })
    }
    if (project) {
      // Best-effort cleanup of the deleted project's own Vercel Blob assets.
      // Only blob URLs belonging to this project are removed; a failure here
      // must never fail the delete or risk unrelated media.
      await deleteProjectBlobs(project)
    }
    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json(
      { error: "Failed to delete project." },
      { status: 500 }
    )
  }
}
