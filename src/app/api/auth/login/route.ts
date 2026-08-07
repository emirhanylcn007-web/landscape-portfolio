import { createHash, timingSafeEqual } from "crypto"
import { NextRequest, NextResponse } from "next/server"
import { isRateLimited } from "@/lib/rate-limit"
import {
  SESSION_COOKIE_NAME,
  sessionCookieOptions,
  signSession,
} from "@/lib/auth-core"

const RATE_LIMIT_MAX = 8
const RATE_LIMIT_WINDOW_SECONDS = 60

function safeEqual(a: string, b: string): boolean {
  const hashA = createHash("sha256").update(a).digest()
  const hashB = createHash("sha256").update(b).digest()
  return timingSafeEqual(hashA, hashB)
}

export async function POST(request: NextRequest) {
  const forwarded = request.headers.get("x-forwarded-for")
  const clientIp = forwarded ? forwarded.split(",")[0].trim() : "unknown"
  if (
    await isRateLimited("login", clientIp, {
      limit: RATE_LIMIT_MAX,
      windowSeconds: RATE_LIMIT_WINDOW_SECONDS,
    })
  ) {
    return NextResponse.json(
      { error: "Too many attempts. Please try again later." },
      { status: 429 }
    )
  }

  let raw: unknown
  try {
    raw = await request.json()
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 })
  }

  if (typeof raw !== "object" || raw === null || Array.isArray(raw)) {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 })
  }

  const body = raw as Record<string, unknown>
  const username =
    typeof body.username === "string" ? body.username.trim().slice(0, 200) : ""
  const password =
    typeof body.password === "string" ? body.password.slice(0, 500) : ""

  const expectedUsername = process.env.ADMIN_USERNAME
  const expectedPassword = process.env.ADMIN_PASSWORD

  if (!expectedUsername || !expectedPassword) {
    return NextResponse.json(
      { error: "Authentication is not configured on the server." },
      { status: 500 }
    )
  }

  if (!username || !password) {
    return NextResponse.json({ error: "Invalid credentials." }, { status: 401 })
  }

  const usernameMatch = safeEqual(username, expectedUsername)
  const passwordMatch = safeEqual(password, expectedPassword)

  if (!usernameMatch || !passwordMatch) {
    return NextResponse.json({ error: "Invalid credentials." }, { status: 401 })
  }

  const token = await signSession()
  if (!token) {
    return NextResponse.json(
      { error: "Authentication is not configured on the server." },
      { status: 500 }
    )
  }

  const response = NextResponse.json({ ok: true })
  response.cookies.set(SESSION_COOKIE_NAME, token, sessionCookieOptions())
  return response
}
