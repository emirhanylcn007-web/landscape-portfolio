import { SignJWT, jwtVerify } from "jose"

export const SESSION_COOKIE_NAME = "admin_session"

export const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 7

export interface SessionPayload {
  sub: "admin"
  role: "admin"
  iat?: number
  exp?: number
}

function getSecretKey(): Uint8Array | null {
  const secret = process.env.SESSION_SECRET
  if (!secret) return null
  return new TextEncoder().encode(secret)
}

export async function signSession(): Promise<string | null> {
  const key = getSecretKey()
  if (!key) return null
  return new SignJWT({ sub: "admin", role: "admin" })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(
      Math.floor(Date.now() / 1000) + SESSION_MAX_AGE_SECONDS
    )
    .sign(key)
}

export async function verifyToken(
  token: string | undefined
): Promise<SessionPayload | null> {
  if (!token) return null
  const key = getSecretKey()
  if (!key) return null
  try {
    const { payload } = await jwtVerify(token, key, { algorithms: ["HS256"] })
    if (payload.sub !== "admin") return null
    return { sub: "admin", role: "admin" }
  } catch {
    return null
  }
}

export function sessionCookieOptions() {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    path: "/",
    maxAge: SESSION_MAX_AGE_SECONDS,
  }
}
