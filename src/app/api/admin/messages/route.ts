import { NextResponse } from "next/server"
import { isAdmin } from "@/lib/auth"
import { getMessages } from "@/lib/stores/messages-store"

export async function GET() {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }
  try {
    const messages = await getMessages()
    return NextResponse.json({ messages })
  } catch {
    return NextResponse.json(
      { error: "Failed to load messages." },
      { status: 500 }
    )
  }
}
