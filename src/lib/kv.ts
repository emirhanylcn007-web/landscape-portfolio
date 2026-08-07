import { Redis } from "@upstash/redis"

const globalForKv = globalThis as unknown as { __portfolioKv?: Redis }

/**
 * Returns a lazily-initialized Upstash Redis (Vercel KV) client, or `null`
 * when the environment is not configured. The public site and the admin
 * panel safely fall back to static data whenever this returns `null`.
 */
export function getKV(): Redis | null {
  if (globalForKv.__portfolioKv) return globalForKv.__portfolioKv
  if (!process.env.KV_REST_API_URL || !process.env.KV_REST_API_TOKEN) {
    return null
  }
  globalForKv.__portfolioKv = Redis.fromEnv()
  return globalForKv.__portfolioKv
}

export function isKVConfigured(): boolean {
  return !!process.env.KV_REST_API_URL && !!process.env.KV_REST_API_TOKEN
}
