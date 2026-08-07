import { NextRequest, NextResponse } from "next/server"
import { isAdmin } from "@/lib/auth"
import { deleteMessage, setMessageRead } from "@/lib/stores/messages-store"

interface RouteContext {
  params: Promise<{ id: string }>
}

export async function PATCH(request: NextRequest, context: RouteContext) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }
  const { id } = await context.params

  let raw: unknown
  try {
    raw = await request.json()
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 })
  }

  const body = raw as Record<string, unknown>
  if (typeof body.read !== "boolean") {
    return NextResponse.json(
      { error: "A read flag is required." },
      { status: 400 }
    )
  }

  try {
    const message = await setMessageRead(id, body.read)
    if (!message) {
      return NextResponse.json({ error: "Not found." }, { status: 404 })
    }
    return NextResponse.json({ message })
  } catch {
    return NextResponse.json(
      { error: "Failed to update message." },
      { status: 500 }
    )
  }
}

export async function DELETE(_request: NextRequest, context: RouteContext) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }
  const { id } = await context.params
  try {
    const deleted = await deleteMessage(id)
    if (!deleted) {
      return NextResponse.json({ error: "Not found." }, { status: 404 })
    }
    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json(
      { error: "Failed to delete message." },
      { status: 500 }
    )
  }
}
