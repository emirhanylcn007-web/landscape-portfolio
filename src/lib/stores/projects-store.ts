import type { Project } from "@/types"
import { projects as staticProjects } from "@/data/projects"
import { getKV } from "@/lib/kv"
import type { AdminProject } from "@/lib/stores/types"

export const PROJECTS_KEY = "portfolio:projects:v1"

export const FEATURED_SLUGS = ["kizilay-camp", "80s-coastal-park"]

export class DuplicateSlugError extends Error {
  constructor(slug: string) {
    super(`A project with the slug "${slug}" already exists.`)
    this.name = "DuplicateSlugError"
  }
}

function seedProjects(): AdminProject[] {
  return staticProjects.map((project, index) => ({
    ...project,
    status: "published",
    order: index,
  }))
}

function toProject({ status, order, tags, ...rest }: AdminProject): Project {
  void status
  void order
  void tags
  return rest as Project
}

export async function getAdminProjects(): Promise<AdminProject[]> {
  const kv = getKV()
  if (!kv) return seedProjects()
  try {
    const raw = await kv.get<AdminProject[]>(PROJECTS_KEY)
    if (!Array.isArray(raw)) {
      const seeded = seedProjects()
      await kv.set(PROJECTS_KEY, seeded)
      return seeded
    }
    return raw
  } catch (error) {
    console.error(
      "[projects-store] KV read failed, falling back to static seed data.",
      error
    )
    return seedProjects()
  }
}

export async function getPublicProjects(): Promise<Project[]> {
  const all = await getAdminProjects()
  return all
    .filter((p) => p.status === "published")
    .sort((a, b) => a.order - b.order)
    .map(toProject)
}

export async function getFeaturedProjects(): Promise<Project[]> {
  const all = await getAdminProjects()
  const bySlug = new Map(
    all.filter((p) => p.status === "published").map((p) => [p.slug, p])
  )
  const featured: Project[] = []
  for (const slug of FEATURED_SLUGS) {
    const project = bySlug.get(slug)
    if (project) featured.push(toProject(project))
  }
  return featured
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  const all = await getAdminProjects()
  const project = all.find(
    (p) => p.slug === slug && p.status === "published"
  )
  return project ? toProject(project) : null
}

export async function getAdminProjectBySlug(
  slug: string
): Promise<AdminProject | null> {
  const all = await getAdminProjects()
  return all.find((p) => p.slug === slug) ?? null
}

async function writeProjects(list: AdminProject[]): Promise<void> {
  const kv = getKV()
  if (!kv) throw new Error("Storage is not configured.")
  await kv.set(PROJECTS_KEY, list)
}

export async function createProject(
  input: AdminProject
): Promise<AdminProject> {
  const all = await getAdminProjects()
  if (all.some((p) => p.slug === input.slug)) {
    throw new DuplicateSlugError(input.slug)
  }
  const nextOrder =
    all.length > 0 ? Math.max(...all.map((p) => p.order)) + 1 : 0
  const next: AdminProject = { ...input, order: nextOrder }
  await writeProjects([...all, next])
  return next
}

export async function updateProject(
  slug: string,
  patch: Partial<AdminProject>
): Promise<AdminProject | null> {
  const all = await getAdminProjects()
  const index = all.findIndex((p) => p.slug === slug)
  if (index === -1) return null

  const nextSlug = patch.slug && patch.slug !== slug ? patch.slug : slug
  if (
    patch.slug &&
    patch.slug !== slug &&
    all.some((p) => p.slug === patch.slug)
  ) {
    throw new DuplicateSlugError(patch.slug)
  }

  const updated: AdminProject = { ...all[index], ...patch, slug: nextSlug }
  all[index] = updated
  await writeProjects(all)
  return updated
}

export async function deleteProject(slug: string): Promise<boolean> {
  const all = await getAdminProjects()
  const filtered = all.filter((p) => p.slug !== slug)
  if (filtered.length === all.length) return false
  await writeProjects(filtered)
  return true
}

export async function reorderProjects(slugs: string[]): Promise<AdminProject[]> {
  const all = await getAdminProjects()
  const bySlug = new Map(all.map((p) => [p.slug, p]))
  const ordered: AdminProject[] = []
  for (const slug of slugs) {
    const project = bySlug.get(slug)
    if (project) ordered.push({ ...project, order: ordered.length })
  }
  for (const project of all) {
    if (!ordered.some((p) => p.slug === project.slug)) {
      ordered.push({ ...project, order: ordered.length })
    }
  }
  await writeProjects(ordered)
  return ordered
}
