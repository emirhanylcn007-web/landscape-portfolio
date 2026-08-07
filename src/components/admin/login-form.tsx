"use client"

import { useState, type FormEvent } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Loader2, Lock, ShieldAlert } from "lucide-react"
import { AdminButton, AdminField, AdminInput } from "@/components/admin/ui"

export function LoginForm() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const nextPath = searchParams.get("next") || "/admin"

  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle")
  const [error, setError] = useState("")
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (submitting) return
    if (!username.trim() || !password) {
      setStatus("error")
      setError("Please enter both username and password.")
      return
    }

    setSubmitting(true)
    setStatus("loading")
    setError("")

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      })

      if (!response.ok) {
        const data = (await response.json().catch(() => ({}))) as {
          error?: string
        }
        setStatus("error")
        setError(data.error || "Invalid credentials.")
        setSubmitting(false)
        return
      }

      setStatus("idle")
      router.replace(nextPath.startsWith("/admin") ? nextPath : "/admin")
      router.refresh()
    } catch {
      setStatus("error")
      setError("Could not reach the server. Please try again.")
      setSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="w-full space-y-5" noValidate>
      <AdminField label="Username" htmlFor="admin-username" required>
        <AdminInput
          id="admin-username"
          type="text"
          autoComplete="username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          disabled={submitting}
          placeholder="Admin username"
        />
      </AdminField>

      <AdminField label="Password" htmlFor="admin-password" required>
        <AdminInput
          id="admin-password"
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          disabled={submitting}
          placeholder="••••••••"
        />
      </AdminField>

      {status === "error" && error && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-xl border border-destructive/20 bg-destructive/[0.04] p-4"
        >
          <ShieldAlert className="mt-0.5 size-4 shrink-0 text-destructive" />
          <p className="text-sm text-foreground/80">{error}</p>
        </div>
      )}

      <AdminButton type="submit" disabled={submitting} className="w-full">
        {submitting ? (
          <>
            <Loader2 className="size-4 animate-spin" />
            Signing in…
          </>
        ) : (
          <>
            <Lock className="size-4" />
            Sign in
          </>
        )}
      </AdminButton>
    </form>
  )
}
