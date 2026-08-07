import { getAdminProjects } from "@/lib/stores/projects-store"
import { getMessages } from "@/lib/stores/messages-store"
import { isKVConfigured } from "@/lib/kv"
import {
  AdminBadge,
  AdminCard,
  AdminPageHeader,
  StatCard,
} from "@/components/admin/ui"

export const dynamic = "force-dynamic"

export default async function AdminDashboardPage() {
  const [projects, messages] = await Promise.all([
    getAdminProjects(),
    getMessages(),
  ])

  const published = projects.filter((p) => p.status === "published").length
  const drafts = projects.filter((p) => p.status === "draft").length
  const unread = messages.filter((m) => !m.read).length

  const environment =
    process.env.VERCEL_ENV ??
    process.env.NODE_ENV ??
    "development"
  const region = process.env.VERCEL_REGION ?? "local"
  const commit = process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 7)

  const stats = [
    { label: "Total Projects", value: projects.length, hint: `${published} published · ${drafts} draft` },
    { label: "Published", value: published, hint: "Visible on the public site" },
    { label: "Drafts", value: drafts, hint: "Hidden from the public site" },
    { label: "Messages", value: messages.length, hint: `${unread} unread` },
    { label: "Unread", value: unread, hint: "Awaiting review" },
  ]

  return (
    <>
      <AdminPageHeader
        title="Dashboard"
        description="Overview of your portfolio content and system status."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {stats.map((stat) => (
          <StatCard key={stat.label} label={stat.label} value={stat.value} hint={stat.hint} />
        ))}
      </div>

      <div className="mt-8 grid gap-4 lg:grid-cols-2">
        <AdminCard>
          <h2 className="font-serif text-xl font-semibold tracking-[-0.01em] text-foreground">
            Storage
          </h2>
          <div className="mt-4 space-y-3">
            <div className="flex items-center justify-between border-b border-foreground/[0.04] pb-3 text-sm">
              <span className="text-muted-foreground/70">Persistence</span>
              {isKVConfigured() ? (
                <AdminBadge tone="success">Vercel KV connected</AdminBadge>
              ) : (
                <AdminBadge tone="warning">Fallback · static data</AdminBadge>
              )}
            </div>
            <p className="text-xs leading-relaxed text-muted-foreground/60">
              {isKVConfigured()
                ? "Admin changes persist to Vercel KV and are reflected on the public site."
                : "Vercel KV is not configured. The site serves the static seed data and admin changes are not persisted. Add KV_REST_API_URL and KV_REST_API_TOKEN to enable persistence."}
            </p>
          </div>
        </AdminCard>

        <AdminCard>
          <h2 className="font-serif text-xl font-semibold tracking-[-0.01em] text-foreground">
            System
          </h2>
          <div className="mt-4 space-y-3 text-sm">
            <div className="flex items-center justify-between border-b border-foreground/[0.04] pb-3">
              <span className="text-muted-foreground/70">Environment</span>
              <span className="font-mono text-xs text-foreground/80">
                {environment}
              </span>
            </div>
            <div className="flex items-center justify-between border-b border-foreground/[0.04] pb-3">
              <span className="text-muted-foreground/70">Region</span>
              <span className="font-mono text-xs text-foreground/80">{region}</span>
            </div>
            <div className="flex items-center justify-between border-b border-foreground/[0.04] pb-3">
              <span className="text-muted-foreground/70">Deployment</span>
              <span className="font-mono text-xs text-foreground/80">
                {commit ?? "n/a"}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground/70">Runtime</span>
              <span className="font-mono text-xs text-foreground/80">Node.js</span>
            </div>
          </div>
        </AdminCard>
      </div>
    </>
  )
}
