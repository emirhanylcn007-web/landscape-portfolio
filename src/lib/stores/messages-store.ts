import { getKV } from "@/lib/kv"
import type { ContactMessage } from "@/lib/stores/types"

export const MESSAGES_KEY = "portfolio:messages:v1"

async function readMessages(): Promise<ContactMessage[]> {
  const kv = getKV()
  if (!kv) return []
  try {
    const raw = await kv.get<ContactMessage[]>(MESSAGES_KEY)
    if (!Array.isArray(raw)) return []
    return raw
  } catch (error) {
    console.error(
      "[messages-store] KV read failed, treating messages as empty.",
      error
    )
    return []
  }
}

export async function getMessages(): Promise<ContactMessage[]> {
  const all = await readMessages()
  return [...all].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  )
}

export async function saveMessage(
  input: Omit<ContactMessage, "id" | "createdAt" | "read">
): Promise<boolean> {
  const kv = getKV()
  if (!kv) return false
  const all = await readMessages()
  const message: ContactMessage = {
    ...input,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    read: false,
  }
  await kv.set(MESSAGES_KEY, [message, ...all])
  return true
}

export async function setMessageRead(
  id: string,
  read: boolean
): Promise<ContactMessage | null> {
  const kv = getKV()
  if (!kv) return null
  const all = await readMessages()
  const index = all.findIndex((m) => m.id === id)
  if (index === -1) return null
  const updated = { ...all[index], read }
  all[index] = updated
  await kv.set(MESSAGES_KEY, all)
  return updated
}

export async function deleteMessage(id: string): Promise<boolean> {
  const kv = getKV()
  if (!kv) return false
  const all = await readMessages()
  const filtered = all.filter((m) => m.id !== id)
  if (filtered.length === all.length) return false
  await kv.set(MESSAGES_KEY, filtered)
  return true
}
