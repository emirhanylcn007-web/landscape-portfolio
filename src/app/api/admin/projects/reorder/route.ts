import { NextRequest, NextResponse } from "next/server"
import { isAdmin } from "@/lib/auth"
import { isKVConfigured } from "@/lib/kv"
import { reorderProjects } from "@/lib/stores/projects-store"

export async function POST(request: NextRequest) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }
  if (!isKVConfigured()) {
    return NextResponse.json(
      {
        error:
          "Storage is not configured. Add KV_REST_API_URL and KV_REST_API_TOKEN to enable editing.",
      },
      { status: 503 }
    )
  }

  let raw: unknown
  try {
    raw = await request.json()
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 })
  }

  const body = raw as Record<string, unknown>
  if (!Array.isArray(body.slugs)) {
    return NextResponse.json(
      { error: "A slug list is required." },
      { status: 400 }
    )
  }

  const slugs = body.slugs
    .filter((s): s is string => typeof s === "string")
    .slice(0, 200)

  if (slugs.length === 0) {
    return NextResponse.json({ error: "A slug list is required." }, { status: 400 })
  }

  try {
    const projects = await reorderProjects(slugs)
    return NextResponse.json({ projects })
  } catch {
    return NextResponse.json(
      { error: "Failed to reorder projects." },
      { status: 500 }
    )
  }
}
