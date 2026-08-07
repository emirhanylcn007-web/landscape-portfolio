"use client"

import { useEffect, useState, type ReactNode } from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname, useRouter } from "next/navigation"
import { useTheme } from "next-themes"
import {
  ExternalLink,
  FolderKanban,
  Inbox,
  LayoutDashboard,
  LogOut,
  Menu,
  Moon,
  Sun,
  X,
} from "lucide-react"
import { cn } from "@/lib/utils"
import LogoIconTransparent from "@/../public/brand/ey-icon-transparent.svg"

const NAV_ITEMS = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/projects", label: "Projects", icon: FolderKanban },
  { href: "/admin/messages", label: "Messages", icon: Inbox },
]

function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true)
  }, [])

  if (!mounted) {
    return <div className="flex size-9 items-center justify-center rounded-full" />
  }

  const isDark = resolvedTheme === "dark"
  return (
    <button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="flex size-9 items-center justify-center rounded-full border border-foreground/[0.08] bg-foreground/[0.02] text-muted-foreground transition-colors hover:text-foreground"
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
    >
      {isDark ? <Sun className="size-4" /> : <Moon className="size-4" />}
    </button>
  )
}

export function AdminShell({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const router = useRouter()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [loggingOut, setLoggingOut] = useState(false)

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMobileOpen(false)
  }, [pathname])

  const handleLogout = async () => {
    if (loggingOut) return
    setLoggingOut(true)
    try {
      await fetch("/api/auth/logout", { method: "POST" })
    } finally {
      router.replace("/admin/login")
      router.refresh()
    }
  }

  const sidebar = (
    <div className="flex h-full flex-col">
      <Link href="/admin" className="flex items-center gap-3 px-6 py-6 select-none">
        <Image src={LogoIconTransparent} alt="EY" className="h-9 w-auto" />
        <div>
          <span className="block font-mono text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-foreground">
            Admin
          </span>
          <span className="block text-[0.625rem] text-muted-foreground/55">
            EY Landscape
          </span>
        </div>
      </Link>

      <nav className="flex-1 space-y-1 px-3 py-4">
        {NAV_ITEMS.map((item) => {
          const active =
            item.href === "/admin"
              ? pathname === "/admin"
              : pathname.startsWith(item.href)
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors",
                active
                  ? "bg-foreground/[0.06] text-foreground"
                  : "text-muted-foreground hover:bg-foreground/[0.03] hover:text-foreground"
              )}
            >
              <item.icon className="size-4" />
              {item.label}
            </Link>
          )
        })}
      </nav>

      <div className="space-y-1 border-t border-foreground/[0.06] px-3 py-4">
        <Link
          href="/"
          className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-foreground/[0.03] hover:text-foreground"
        >
          <ExternalLink className="size-4" />
          View Website
        </Link>
        <button
          onClick={handleLogout}
          disabled={loggingOut}
          className="flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium text-destructive transition-colors hover:bg-destructive/[0.06] disabled:opacity-50"
        >
          <LogOut className="size-4" />
          {loggingOut ? "Signing out…" : "Log out"}
        </button>
      </div>
    </div>
  )

  return (
    <div translate="no" className="min-h-screen w-full bg-background">
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 border-r border-foreground/[0.06] bg-card lg:block">
        {sidebar}
      </aside>

      {/* Mobile top bar */}
      <div className="sticky top-0 z-40 flex h-16 items-center justify-between border-b border-foreground/[0.06] bg-background/80 px-5 backdrop-blur-lg lg:hidden">
        <button
          onClick={() => setMobileOpen(true)}
          className="flex size-9 items-center justify-center rounded-full border border-foreground/[0.08] bg-foreground/[0.02] text-foreground"
          aria-label="Open menu"
        >
          <Menu className="size-4" />
        </button>
        <Link href="/admin" className="flex items-center gap-2 select-none">
          <Image src={LogoIconTransparent} alt="EY" className="h-7 w-auto" />
          <span className="font-mono text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-foreground">
            Admin
          </span>
        </Link>
        <ThemeToggle />
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-foreground/25 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <aside className="absolute inset-y-0 left-0 flex w-72 flex-col bg-card shadow-2xl">
            <div className="flex items-center justify-between pr-4">
              <Link href="/admin" className="flex items-center gap-3 px-6 py-6 select-none">
                <Image src={LogoIconTransparent} alt="EY" className="h-9 w-auto" />
                <span className="font-mono text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-foreground">
                  Admin
                </span>
              </Link>
              <button
                onClick={() => setMobileOpen(false)}
                className="flex size-9 items-center justify-center rounded-full text-muted-foreground hover:bg-foreground/[0.05] hover:text-foreground"
                aria-label="Close menu"
              >
                <X className="size-4" />
              </button>
            </div>
            {sidebar}
          </aside>
        </div>
      )}

      {/* Main content */}
      <div className="lg:pl-64">
        <div className="hidden items-center justify-end gap-3 px-8 py-5 lg:flex">
          <ThemeToggle />
        </div>
        <main className="mx-auto w-full max-w-6xl px-5 pb-20 lg:px-8">{children}</main>
      </div>
    </div>
  )
}
