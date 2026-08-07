"use client"

import { usePathname } from "next/navigation"
import type { ReactNode } from "react"
import { LenisProvider } from "@/components/layout/lenis-provider"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"

/**
 * Conditionally renders the public header/footer and smooth-scroll provider.
 * Admin routes (/admin) render as a standalone shell so the public chrome
 * never appears on the admin panel.
 */
export function SiteShell({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const isAdmin = pathname.startsWith("/admin")

  if (isAdmin) {
    return <main className="flex-1">{children}</main>
  }

  return (
    <LenisProvider>
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </LenisProvider>
  )
}
