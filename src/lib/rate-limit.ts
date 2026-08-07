import { getKV } from "@/lib/kv"

export type RateLimitNamespace = "login" | "contact"

interface RateLimitOptions {
  limit: number
  windowSeconds: number
}

const RATE_LIMIT_PREFIX = "rate-limit"

const memoryHits = new Map<string, { count: number; resetAt: number }>()

function memoryIsLimited(
  key: string,
  limit: number,
  windowMs: number
): boolean {
  const now = Date.now()
  const entry = memoryHits.get(key)
  if (!entry || entry.resetAt <= now) {
    memoryHits.set(key, { count: 1, resetAt: now + windowMs })
    return false
  }
  entry.count += 1
  return entry.count > limit
}

function safeIdentifier(identifier: string): string {
  return identifier.replace(/[^a-zA-Z0-9._:-]/g, "_").slice(0, 200)
}

export async function isRateLimited(
  namespace: RateLimitNamespace,
  identifier: string,
  { limit, windowSeconds }: RateLimitOptions
): Promise<boolean> {
  const key = `${RATE_LIMIT_PREFIX}:${namespace}:${safeIdentifier(identifier)}`
  const kv = getKV()

  if (!kv) {
    return memoryIsLimited(key, limit, windowSeconds * 1000)
  }

  try {
    const count = await kv.incr(key)
    if (count === 1) {
      await kv.expire(key, windowSeconds).catch(() => {})
    }
    return count > limit
  } catch (error) {
    console.error(
      "[rate-limit] Redis check failed, using in-memory fallback.",
      error
    )
    return memoryIsLimited(key, limit, windowSeconds * 1000)
  }
}
