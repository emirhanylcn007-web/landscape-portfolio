"use client"

import { useCallback, useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import {
  Check,
  Loader2,
  Mail,
  Phone,
  Tag,
  Trash2,
} from "lucide-react"
import { adminFetch } from "@/components/admin/api"
import { ConfirmDialog } from "@/components/admin/confirm-dialog"
import {
  AdminBadge,
  AdminCard,
  AdminPageHeader,
} from "@/components/admin/ui"
import type { ContactMessage } from "@/lib/stores/types"

function formatDate(iso: string): string {
  try {
    return new Date(iso).toLocaleString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  } catch {
    return iso
  }
}

export function MessagesManager() {
  const router = useRouter()
  const [messages, setMessages] = useState<ContactMessage[] | null>(null)
  const [loadError, setLoadError] = useState("")
  const [busy, setBusy] = useState(false)
  const [pendingDelete, setPendingDelete] = useState<ContactMessage | null>(null)
  const [deleting, setDeleting] = useState(false)

  const load = useCallback(async () => {
    setLoadError("")
    try {
      const data = await adminFetch<{ messages: ContactMessage[] }>(
        "/api/admin/messages"
      )
      setMessages(data.messages)
    } catch (error) {
      setLoadError(error instanceof Error ? error.message : "Failed to load messages.")
    }
  }, [])

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void load()
  }, [load])

  const toggleRead = async (message: ContactMessage) => {
    if (busy) return
    setBusy(true)
    try {
      const data = await adminFetch<{ message: ContactMessage }>(
        `/api/admin/messages/${message.id}`,
        {
          method: "PATCH",
          body: JSON.stringify({ read: !message.read }),
        }
      )
      setMessages((prev) =>
        prev
          ? prev.map((m) => (m.id === data.message.id ? data.message : m))
          : prev
      )
      router.refresh()
    } catch (error) {
      setLoadError(error instanceof Error ? error.message : "Failed to update message.")
    } finally {
      setBusy(false)
    }
  }

  const confirmDelete = async () => {
    if (!pendingDelete || deleting) return
    setDeleting(true)
    try {
      await adminFetch(`/api/admin/messages/${pendingDelete.id}`, {
        method: "DELETE",
      })
      setMessages((prev) => (prev ? prev.filter((m) => m.id !== pendingDelete.id) : prev))
      setPendingDelete(null)
      router.refresh()
    } catch (error) {
      setLoadError(error instanceof Error ? error.message : "Failed to delete message.")
      setPendingDelete(null)
    } finally {
      setDeleting(false)
    }
  }

  const unreadCount = messages?.filter((m) => !m.read).length ?? 0

  return (
    <>
      <AdminPageHeader
        title="Messages"
        description="Contact form inquiries. Mark messages as read once reviewed."
      />

      {unreadCount > 0 && (
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/[0.05] px-4 py-1.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-primary">
          {unreadCount} unread {unreadCount === 1 ? "message" : "messages"}
        </div>
      )}

      {loadError && (
        <div
          role="alert"
          className="mb-6 rounded-xl border border-destructive/20 bg-destructive/[0.04] p-4 text-sm text-foreground/80"
        >
          {loadError}
        </div>
      )}

      {!messages && !loadError && (
        <div className="flex items-center gap-3 py-16 text-sm text-muted-foreground">
          <Loader2 className="size-4 animate-spin" />
          Loading messages…
        </div>
      )}

      {messages && messages.length === 0 && (
        <AdminCard>
          <p className="text-sm text-muted-foreground/70">
            No messages yet. Inquiries from the contact form will appear here once
            storage is configured.
          </p>
        </AdminCard>
      )}

      {messages && messages.length > 0 && (
        <div className="space-y-3">
          {messages.map((message) => (
            <AdminCard
              key={message.id}
              className={message.read ? "opacity-80" : "border-primary/20"}
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-serif text-lg font-semibold tracking-[-0.01em] text-foreground">
                      {message.name}
                    </span>
                    {!message.read && <AdminBadge tone="success">New</AdminBadge>}
                  </div>
                  <p className="mt-1 flex items-center gap-2 font-mono text-[0.6875rem] text-muted-foreground/60">
                    <Mail className="size-3.5" />
                    {message.email}
                    <span className="text-muted-foreground/30">·</span>
                    {formatDate(message.createdAt)}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <button
                    onClick={() => toggleRead(message)}
                    disabled={busy}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-foreground/[0.08] px-3 py-2 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground disabled:opacity-50"
                    title={message.read ? "Mark as unread" : "Mark as read"}
                  >
                    {message.read ? (
                      <>
                        <Mail className="size-3.5" />
                        Unread
                      </>
                    ) : (
                      <>
                        <Check className="size-3.5" />
                        Mark read
                      </>
                    )}
                  </button>
                  <button
                    onClick={() => setPendingDelete(message)}
                    className="flex size-9 items-center justify-center rounded-lg border border-destructive/20 text-destructive transition-colors hover:bg-destructive/[0.06]"
                    aria-label="Delete message"
                  >
                    <Trash2 className="size-4" />
                  </button>
                </div>
              </div>

              <div className="mt-4">
                <span className="font-mono text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-muted-foreground/50">
                  {message.subject || "No subject"}
                </span>
                <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-foreground/80">
                  {message.message}
                </p>
                {(message.phone || message.projectType) && (
                  <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[0.6875rem] text-muted-foreground/55">
                    {message.phone && (
                      <span className="flex items-center gap-1.5">
                        <Phone className="size-3.5" />
                        {message.phone}
                      </span>
                    )}
                    {message.projectType && (
                      <span className="flex items-center gap-1.5">
                        <Tag className="size-3.5" />
                        {message.projectType}
                      </span>
                    )}
                  </div>
                )}
              </div>
            </AdminCard>
          ))}
        </div>
      )}

      <ConfirmDialog
        open={pendingDelete !== null}
        title="Delete message?"
        description={
          pendingDelete
            ? `The message from "${pendingDelete.name}" (${pendingDelete.email}) will be permanently removed. This cannot be undone.`
            : ""
        }
        busy={deleting}
        confirmLabel="Delete message"
        onConfirm={confirmDelete}
        onCancel={() => setPendingDelete(null)}
      />
    </>
  )
}
