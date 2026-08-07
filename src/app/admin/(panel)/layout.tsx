import type { ReactNode } from "react"
import { redirect } from "next/navigation"
import { getSession } from "@/lib/auth"
import { AdminShell } from "@/components/admin/admin-shell"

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
