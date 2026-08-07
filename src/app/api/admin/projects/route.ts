import { NextRequest, NextResponse } from "next/server"
import { isAdmin } from "@/lib/auth"
import { isKVConfigured } from "@/lib/kv"
import { validateProjectInput } from "@/lib/admin/validation"
import {
  createProject,
  DuplicateSlugError,
  getAdminProjects,
} from "@/lib/stores/projects-store"

function storageNotConfigured() {
  return NextResponse.json(
    {
      error:
        "Storage is not configured. Add KV_REST_API_URL and KV_REST_API_TOKEN to enable editing.",
    },
    { status: 503 }
  )
}

export async function GET() {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }
  try {
    const projects = await getAdminProjects()
    return NextResponse.json({ projects })
  } catch {
    return NextResponse.json(
      { error: "Failed to load projects." },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }
  if (!isKVConfigured()) {
    return storageNotConfigured()
  }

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
    const project = await createProject(result.data as Parameters<typeof createProject>[0])
    return NextResponse.json({ project }, { status: 201 })
  } catch (error) {
    if (error instanceof DuplicateSlugError) {
      return NextResponse.json({ error: error.message }, { status: 409 })
    }
    return NextResponse.json(
      { error: "Failed to create project." },
      { status: 500 }
    )
  }
}
