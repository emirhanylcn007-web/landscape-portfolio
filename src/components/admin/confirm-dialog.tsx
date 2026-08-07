"use client"

import { AlertTriangle } from "lucide-react"
import { AdminButton } from "@/components/admin/ui"

export function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel = "Delete",
  busy = false,
  onConfirm,
  onCancel,
}: {
  open: boolean
  title: string
  description: string
  confirmLabel?: string
  busy?: boolean
  onConfirm: () => void
  onCancel: () => void
}) {
  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-foreground/25 p-6 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onCancel()
      }}
    >
      <div className="w-full max-w-md rounded-2xl border border-foreground/[0.06] bg-card p-7 shadow-2xl">
        <div className="flex items-start gap-4">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-destructive/[0.1]">
            <AlertTriangle className="size-5 text-destructive" />
          </span>
          <div>
            <h2 className="font-serif text-xl font-semibold tracking-[-0.01em] text-foreground">
              {title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground/75">
              {description}
            </p>
          </div>
        </div>
        <div className="mt-7 flex justify-end gap-3">
          <AdminButton variant="outline" onClick={onCancel} disabled={busy}>
            Cancel
          </AdminButton>
          <AdminButton variant="danger" onClick={onConfirm} disabled={busy}>
            {busy ? "Working…" : confirmLabel}
          </AdminButton>
        </div>
      </div>
    </div>
  )
}
