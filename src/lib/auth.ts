import { cookies } from "next/headers"
import {
  SESSION_COOKIE_NAME,
  verifyToken,
  type SessionPayload,
} from "@/lib/auth-core"

export async function getSession(): Promise<SessionPayload | null> {
  const cookieStore = await cookies()
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value
  return verifyToken(token)
}

export async function isAdmin(): Promise<boolean> {
  const session = await getSession()
  return session !== null
}
