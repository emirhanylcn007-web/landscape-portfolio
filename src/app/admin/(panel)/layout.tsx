import type { ReactNode } from "react"
import type { Metadata } from "next"
import { redirect } from "next/navigation"
import { getSession } from "@/lib/auth"
import { AdminShell } from "@/components/admin/admin-shell"

export const metadata: Metadata = {
  robots: {
    index: false,
    follow: false,
  },
}

export default async function AdminPanelLayout({
  children,
}: {
  children: ReactNode
}) {
  const session = await getSession()
  if (!session) {
    redirect("/admin/login")
  }

  return <AdminShell>{children}</AdminShell>
}
