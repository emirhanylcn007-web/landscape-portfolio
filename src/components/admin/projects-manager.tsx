"use client"

import { useCallback, useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  ArrowDown,
  ArrowUp,
  Eye,
  ExternalLink,
  Loader2,
  Pencil,
  Plus,
  Trash2,
} from "lucide-react"
import { adminFetch } from "@/components/admin/api"
import { ConfirmDialog } from "@/components/admin/confirm-dialog"
import {
  AdminBadge,
  AdminButton,
  AdminCard,
  AdminPageHeader,
} from "@/components/admin/ui"
import type { AdminProject } from "@/lib/stores/types"

export function ProjectsManager() {
  const router = useRouter()
  const [projects, setProjects] = useState<AdminProject[] | null>(null)
  const [loadError, setLoadError] = useState("")
  const [busy, setBusy] = useState(false)
  const [pendingDelete, setPendingDelete] = useState<AdminProject | null>(null)
  const [deleting, setDeleting] = useState(false)

  const load = useCallback(async () => {
    setLoadError("")
    try {
      const data = await adminFetch<{ projects: AdminProject[] }>(
        "/api/admin/projects"
      )
      setProjects(data.projects)
    } catch (error) {
      setLoadError(error instanceof Error ? error.message : "Failed to load projects.")
    }
  }, [])

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void load()
  }, [load])

  const move = async (index: number, direction: -1 | 1) => {
    if (!projects) return
    const target = index + direction
    if (target < 0 || target >= projects.length) return
    const next = [...projects]
    const [item] = next.splice(index, 1)
    next.splice(target, 0, item)
    setProjects(next)
    setBusy(true)
    try {
      const data = await adminFetch<{ projects: AdminProject[] }>(
        "/api/admin/projects/reorder",
        {
          method: "POST",
          body: JSON.stringify({ slugs: next.map((p) => p.slug) }),
        }
      )
      setProjects(data.projects)
    } catch (error) {
      setLoadError(error instanceof Error ? error.message : "Failed to reorder projects.")
      void load()
    } finally {
      setBusy(false)
    }
  }

  const toggleStatus = async (project: AdminProject) => {
    if (busy) return
    const nextStatus = project.status === "published" ? "draft" : "published"
    setBusy(true)
    try {
      const data = await adminFetch<{ project: AdminProject }>(
        `/api/admin/projects/${project.slug}`,
        {
          method: "PATCH",
          body: JSON.stringify({ ...project, status: nextStatus }),
        }
      )
      setProjects((prev) =>
        prev
          ? prev.map((p) => (p.slug === data.project.slug ? data.project : p))
          : prev
      )
      router.refresh()
    } catch (error) {
      setLoadError(error instanceof Error ? error.message : "Failed to update status.")
    } finally {
      setBusy(false)
    }
  }

  const confirmDelete = async () => {
    if (!pendingDelete || deleting) return
    setDeleting(true)
    try {
      await adminFetch(`/api/admin/projects/${pendingDelete.slug}`, {
        method: "DELETE",
      })
      setProjects((prev) => (prev ? prev.filter((p) => p.slug !== pendingDelete.slug) : prev))
      setPendingDelete(null)
      router.refresh()
    } catch (error) {
      setLoadError(error instanceof Error ? error.message : "Failed to delete project.")
      setPendingDelete(null)
    } finally {
      setDeleting(false)
    }
  }

  return (
    <>
      <AdminPageHeader
        title="Projects"
        description="Create, edit, reorder and manage the published status of portfolio projects."
        actions={
          <Link href="/admin/projects/new">
            <AdminButton>
              <Plus className="size-4" />
              New Project
            </AdminButton>
          </Link>
        }
      />

      {loadError && (
        <div
          role="alert"
          className="mb-6 rounded-xl border border-destructive/20 bg-destructive/[0.04] p-4 text-sm text-foreground/80"
        >
          {loadError}
        </div>
      )}

      {!projects && !loadError && (
        <div className="flex items-center gap-3 py-16 text-sm text-muted-foreground">
          <Loader2 className="size-4 animate-spin" />
          Loading projects…
        </div>
      )}

      {projects && projects.length === 0 && (
        <AdminCard>
          <p className="text-sm text-muted-foreground/70">
            No projects yet. Create your first project to get started.
          </p>
        </AdminCard>
      )}

      {projects && projects.length > 0 && (
        <div className="space-y-3">
          {projects.map((project, index) => (
            <AdminCard key={project.slug} className="flex items-center gap-4 p-4 sm:p-5">
              <div className="hidden flex-col gap-1 sm:flex">
                <button
                  onClick={() => move(index, -1)}
                  disabled={index === 0 || busy}
                  className="flex size-7 items-center justify-center rounded-lg border border-foreground/[0.06] text-muted-foreground transition-colors hover:text-foreground disabled:opacity-30"
                  aria-label="Move up"
                >
                  <ArrowUp className="size-3.5" />
                </button>
                <button
                  onClick={() => move(index, 1)}
                  disabled={index === projects.length - 1 || busy}
                  className="flex size-7 items-center justify-center rounded-lg border border-foreground/[0.06] text-muted-foreground transition-colors hover:text-foreground disabled:opacity-30"
                  aria-label="Move down"
                >
                  <ArrowDown className="size-3.5" />
                </button>
              </div>

              <div className="relative h-16 w-24 shrink-0 overflow-hidden rounded-lg bg-foreground/[0.03]">
                <Image
                  src={project.heroImage}
                  alt={project.title}
                  fill
                  sizes="96px"
                  className="object-cover"
                />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-mono text-[0.625rem] font-semibold uppercase tracking-[0.14em] text-muted-foreground/50">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <AdminBadge tone={project.status === "published" ? "success" : "warning"}>
                    {project.status}
                  </AdminBadge>
                </div>
                <h3 className="mt-1 truncate font-serif text-lg font-semibold tracking-[-0.01em] text-foreground">
                  {project.title}
                </h3>
                <p className="mt-0.5 truncate font-mono text-[0.6875rem] text-muted-foreground/55">
                  /projects/{project.slug} · {project.category}
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <button
                  onClick={() => toggleStatus(project)}
                  disabled={busy}
                  className="hidden items-center gap-1.5 rounded-lg border border-foreground/[0.08] px-3 py-2 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground disabled:opacity-50 md:flex"
                  title={
                    project.status === "published"
                      ? "Move to draft"
                      : "Publish"
                  }
                >
                  <Eye className="size-3.5" />
                  {project.status === "published" ? "Unpublish" : "Publish"}
                </button>
                <Link
                  href={`/projects/${project.slug}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex size-9 items-center justify-center rounded-lg border border-foreground/[0.08] text-muted-foreground transition-colors hover:text-foreground"
                  aria-label="View on site"
                >
                  <ExternalLink className="size-4" />
                </Link>
                <Link
                  href={`/admin/projects/${project.slug}/edit`}
                  className="flex size-9 items-center justify-center rounded-lg border border-foreground/[0.08] text-muted-foreground transition-colors hover:text-foreground"
                  aria-label="Edit project"
                >
                  <Pencil className="size-4" />
                </Link>
                <button
                  onClick={() => setPendingDelete(project)}
                  className="flex size-9 items-center justify-center rounded-lg border border-destructive/20 text-destructive transition-colors hover:bg-destructive/[0.06]"
                  aria-label="Delete project"
                >
                  <Trash2 className="size-4" />
                </button>
              </div>
            </AdminCard>
          ))}
        </div>
      )}

      <ConfirmDialog
        open={pendingDelete !== null}
        title="Delete project?"
        description={
          pendingDelete
            ? `"${pendingDelete.title}" and all of its content will be permanently removed. This cannot be undone.`
            : ""
        }
        busy={deleting}
        onConfirm={confirmDelete}
        onCancel={() => setPendingDelete(null)}
      />
    </>
  )
}
