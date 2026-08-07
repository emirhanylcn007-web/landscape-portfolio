"use client"

import { useEffect, useRef, useState, type ReactNode, type FormEvent } from "react"
import { useRouter } from "next/navigation"
import { ArrowLeft, Loader2, Plus, Save, Trash2, Wand2 } from "lucide-react"
import { adminFetch, AdminApiError } from "@/components/admin/api"
import { GalleryImageUploader, MediaUpload } from "@/components/admin/media-upload"
import {
  AdminButton,
  AdminCard,
  AdminField,
  AdminInput,
  AdminSelect,
  AdminTextarea,
} from "@/components/admin/ui"
import { isBlobUrl } from "@/lib/admin/media"
import { deleteBlob } from "@/lib/admin/uploads-client"
import type { GalleryItem } from "@/types"
import type { AdminProject, ProjectStatus } from "@/lib/stores/types"

interface FactRow {
  label: string
  value: string
}

interface GalleryRow {
  src: string
  alt: string
  title: string
  description: string
  layout: GalleryItem["layout"]
}

interface FormState {
  title: string
  slug: string
  projectNumber: string
  shortTitle: string
  englishTitle: string
  category: string
  academicLabel: string
  year: string
  location: string
  area: string
  status: ProjectStatus
  tags: string
  heroSubtitle: string
  shortDescription: string
  fullDescription: string
  conceptTitle: string
  conceptDescription: string
  heroImage: string
  heroAlt: string
  masterplanImage: string
  masterplanTitle: string
  masterplanDescription: string
  masterplanAlt: string
  pdfFile: string
  role: string
  software: string
  services: string
  highlights: string
  facts: FactRow[]
  gallery: GalleryRow[]
  mediaEnabled: boolean
  mediaSrc: string
  mediaPoster: string
  mediaTitle: string
  mediaDescription: string
  presentationEnabled: boolean
  presentationSrc: string
  presentationTitle: string
  presentationDescription: string
}

const initialForm: FormState = {
  title: "",
  slug: "",
  projectNumber: "",
  shortTitle: "",
  englishTitle: "",
  category: "",
  academicLabel: "Landscape Design Project",
  year: new Date().getFullYear().toString(),
  location: "",
  area: "",
  status: "draft",
  tags: "",
  heroSubtitle: "",
  shortDescription: "",
  fullDescription: "",
  conceptTitle: "Concept",
  conceptDescription: "",
  heroImage: "",
  heroAlt: "",
  masterplanImage: "",
  masterplanTitle: "",
  masterplanDescription: "",
  masterplanAlt: "",
  pdfFile: "",
  role: "",
  software: "",
  services: "",
  highlights: "",
  facts: [],
  gallery: [],
  mediaEnabled: false,
  mediaSrc: "",
  mediaPoster: "",
  mediaTitle: "Project Video",
  mediaDescription: "",
  presentationEnabled: false,
  presentationSrc: "",
  presentationTitle: "Presentation Board",
  presentationDescription: "",
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 120)
}

function splitList(value: string): string[] {
  return value
    .split(/[,\n]/)
    .map((s) => s.trim())
    .filter(Boolean)
}

function fromProject(project: AdminProject): FormState {
  return {
    title: project.title ?? "",
    slug: project.slug ?? "",
    projectNumber: project.projectNumber ?? "",
    shortTitle: project.shortTitle ?? "",
    englishTitle: project.englishTitle ?? "",
    category: project.category ?? "",
    academicLabel: project.academicLabel ?? "",
    year: String(project.year ?? ""),
    location: project.location ?? "",
    area: project.area ?? "",
    status: project.status,
    tags: (project.tags ?? []).join(", "),
    heroSubtitle: project.heroSubtitle ?? "",
    shortDescription: project.shortDescription ?? "",
    fullDescription: project.fullDescription ?? "",
    conceptTitle: project.conceptTitle ?? "",
    conceptDescription: project.conceptDescription ?? "",
    heroImage: project.heroImage ?? "",
    heroAlt: project.heroAlt ?? "",
    masterplanImage: project.masterplanImage ?? "",
    masterplanTitle: project.masterplanTitle ?? "",
    masterplanDescription: project.masterplanDescription ?? "",
    masterplanAlt: project.masterplanAlt ?? "",
    pdfFile: project.pdfFile ?? "",
    role: (project.role ?? []).join(", "),
    software: (project.software ?? []).join(", "),
    services: (project.services ?? []).join(", "),
    highlights: (project.highlights ?? []).join("\n"),
    facts: (project.facts ?? []).map((f) => ({ label: f.label, value: f.value })),
    gallery: (project.gallery ?? []).map((g) => ({
      src: g.src,
      alt: g.alt,
      title: g.title,
      description: g.description,
      layout: g.layout,
    })),
    mediaEnabled: !!project.media,
    mediaSrc: project.media?.src ?? "",
    mediaPoster: project.media?.poster ?? "",
    mediaTitle: project.media?.title ?? "Project Video",
    mediaDescription: project.media?.description ?? "",
    presentationEnabled: !!project.presentationBoard,
    presentationSrc: project.presentationBoard?.src ?? "",
    presentationTitle: project.presentationBoard?.title ?? "Presentation Board",
    presentationDescription: project.presentationBoard?.description ?? "",
  }
}

function toPayload(form: FormState): Record<string, unknown> {
  const facts = form.facts.filter((f) => f.label.trim() && f.value.trim())
  const gallery = form.gallery.filter((g) => g.src.trim())
  return {
    title: form.title,
    slug: form.slug,
    projectNumber: form.projectNumber,
    shortTitle: form.shortTitle,
    englishTitle: form.englishTitle,
    category: form.category,
    academicLabel: form.academicLabel,
    year: Number(form.year),
    location: form.location,
    area: form.area,
    status: form.status,
    tags: splitList(form.tags),
    heroSubtitle: form.heroSubtitle,
    shortDescription: form.shortDescription,
    fullDescription: form.fullDescription,
    conceptTitle: form.conceptTitle,
    conceptDescription: form.conceptDescription,
    heroImage: form.heroImage,
    heroAlt: form.heroAlt,
    masterplanImage: form.masterplanImage,
    masterplanTitle: form.masterplanTitle,
    masterplanDescription: form.masterplanDescription,
    masterplanAlt: form.masterplanAlt,
    pdfFile: form.pdfFile,
    role: splitList(form.role),
    software: splitList(form.software),
    services: splitList(form.services),
    highlights: splitList(form.highlights),
    facts,
    gallery: gallery.map((g) => ({
      src: g.src,
      alt: g.alt,
      title: g.title,
      description: g.description,
      layout: g.layout,
    })),
    media:
      form.mediaEnabled && form.mediaSrc.trim()
        ? {
            type: "video",
            src: form.mediaSrc,
            poster: form.mediaPoster,
            title: form.mediaTitle,
            description: form.mediaDescription,
          }
        : undefined,
    presentationBoard:
      form.presentationEnabled && form.presentationSrc.trim()
        ? {
            src: form.presentationSrc,
            title: form.presentationTitle,
            description: form.presentationDescription,
          }
        : undefined,
  }
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <AdminCard>
      <h2 className="mb-5 font-serif text-lg font-semibold tracking-[-0.01em] text-foreground">
        {title}
      </h2>
      <div className="grid gap-5">{children}</div>
    </AdminCard>
  )
}

export function ProjectForm({ slug }: { slug?: string }) {
  const router = useRouter()
  const isEdit = !!slug

  const [form, setForm] = useState<FormState>(initialForm)
  const [loading, setLoading] = useState(isEdit)
  const [saving, setSaving] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [formError, setFormError] = useState("")
  const pendingDeletesRef = useRef<Set<string>>(new Set())

  const queueDelete = (url: string) => {
    if (isBlobUrl(url)) pendingDeletesRef.current.add(url)
  }

  const flushDeletes = () => {
    const urls = [...pendingDeletesRef.current]
    pendingDeletesRef.current.clear()
    for (const url of urls) {
      deleteBlob(url).catch(() => {})
    }
  }

  const setField = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }))
    if (errors[key as string]) {
      setErrors((prev) => {
        const next = { ...prev }
        delete next[key as string]
        return next
      })
    }
  }

  useEffect(() => {
    if (!slug) return
    let cancelled = false
    ;(async () => {
      try {
        const data = await adminFetch<{ project: AdminProject }>(
          `/api/admin/projects/${slug}`
        )
        if (!cancelled) setForm(fromProject(data.project))
      } catch (error) {
        if (!cancelled) {
          setFormError(error instanceof Error ? error.message : "Failed to load project.")
        }
      } finally {
        if (!cancelled) setLoading(false)
      }
    })()
    return () => {
      cancelled = true
    }
  }, [slug])

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (saving) return
    setSaving(true)
    setFormError("")
    setErrors({})

    const payload = toPayload(form)

    try {
      if (isEdit) {
        await adminFetch(`/api/admin/projects/${slug}`, {
          method: "PATCH",
          body: JSON.stringify(payload),
        })
      } else {
        await adminFetch("/api/admin/projects", {
          method: "POST",
          body: JSON.stringify(payload),
        })
      }
      flushDeletes()
      router.push("/admin/projects")
      router.refresh()
    } catch (error) {
      if (error instanceof AdminApiError) {
        if (error.fields && Object.keys(error.fields).length > 0) {
          setErrors(error.fields)
          setFormError("Please review the highlighted fields.")
        } else {
          setFormError(error.message)
        }
      } else if (error instanceof Error) {
        setFormError(error.message)
      } else {
        setFormError("Something went wrong.")
      }
      setSaving(false)
    }
  }

  const addFact = () => setField("facts", [...form.facts, { label: "", value: "" }])
  const addGallery = () =>
    setField("gallery", [
      ...form.gallery,
      { src: "", alt: "", title: "", description: "", layout: "standard" },
    ])

  if (loading) {
    return (
      <div className="flex items-center gap-3 py-16 text-sm text-muted-foreground">
        <Loader2 className="size-4 animate-spin" />
        Loading project…
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => router.push("/admin/projects")}
            className="flex size-10 items-center justify-center rounded-full border border-foreground/[0.08] text-muted-foreground transition-colors hover:text-foreground"
            aria-label="Back to projects"
          >
            <ArrowLeft className="size-4" />
          </button>
          <div>
            <h1 className="font-serif text-3xl font-semibold tracking-[-0.02em] text-foreground">
              {isEdit ? "Edit Project" : "New Project"}
            </h1>
            <p className="mt-1 text-sm text-muted-foreground/70">
              {isEdit ? `Editing "${slug}"` : "Create a new portfolio project."}
            </p>
          </div>
        </div>
        <AdminButton type="submit" disabled={saving}>
          {saving ? (
            <>
              <Loader2 className="size-4 animate-spin" />
              Saving…
            </>
          ) : (
            <>
              <Save className="size-4" />
              Save Project
            </>
          )}
        </AdminButton>
      </div>

      {formError && (
        <div
          role="alert"
          className="mb-6 rounded-xl border border-destructive/20 bg-destructive/[0.04] p-4 text-sm text-foreground/80"
        >
          {formError}
        </div>
      )}

      <div className="space-y-6">
        <Section title="General">
          <div className="grid gap-5 sm:grid-cols-2">
            <AdminField label="Title" required error={errors.title}>
              <AdminInput
                value={form.title}
                onChange={(e) => {
                  const title = e.target.value
                  setField("title", title)
                  if (!isEdit || !form.slug) setField("slug", slugify(title))
                }}
                placeholder="Project name"
              />
            </AdminField>
            <AdminField
              label="Slug"
              required
              error={errors.slug}
              hint="URL path: /projects/{slug}. Lowercase letters, numbers and dashes."
            >
              <div className="flex gap-2">
                <AdminInput
                  value={form.slug}
                  onChange={(e) => setField("slug", slugify(e.target.value))}
                  placeholder="project-slug"
                  className="flex-1"
                />
                <button
                  type="button"
                  onClick={() => setField("slug", slugify(form.title))}
                  className="flex shrink-0 items-center gap-1.5 rounded-xl border border-foreground/[0.08] px-3 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
                  title="Generate slug from title"
                >
                  <Wand2 className="size-3.5" />
                  Auto
                </button>
              </div>
            </AdminField>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <AdminField label="Project Number" hint="e.g. 01, 02">
              <AdminInput
                value={form.projectNumber}
                onChange={(e) => setField("projectNumber", e.target.value)}
                placeholder="01"
              />
            </AdminField>
            <AdminField label="Short Title">
              <AdminInput
                value={form.shortTitle}
                onChange={(e) => setField("shortTitle", e.target.value)}
                placeholder="Card / listing title"
              />
            </AdminField>
            <AdminField label="English Title">
              <AdminInput
                value={form.englishTitle}
                onChange={(e) => setField("englishTitle", e.target.value)}
                placeholder="Full project title"
              />
            </AdminField>
            <AdminField label="Academic Label">
              <AdminInput
                value={form.academicLabel}
                onChange={(e) => setField("academicLabel", e.target.value)}
                placeholder="Landscape Design Project"
              />
            </AdminField>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <AdminField label="Category" required error={errors.category}>
              <AdminInput
                value={form.category}
                onChange={(e) => setField("category", e.target.value)}
                placeholder="Recreation & Camp"
              />
            </AdminField>
            <AdminField label="Year" required error={errors.year}>
              <AdminInput
                type="number"
                value={form.year}
                onChange={(e) => setField("year", e.target.value)}
                placeholder="2026"
              />
            </AdminField>
            <AdminField label="Location" required error={errors.location}>
              <AdminInput
                value={form.location}
                onChange={(e) => setField("location", e.target.value)}
                placeholder="Gevaş, Van, Türkiye"
              />
            </AdminField>
            <AdminField label="Area">
              <AdminInput
                value={form.area}
                onChange={(e) => setField("area", e.target.value)}
                placeholder="9 hectares / 90,000 m²"
              />
            </AdminField>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <AdminField label="Status" hint="Draft projects stay hidden from the public site.">
              <AdminSelect
                value={form.status}
                onChange={(e) => setField("status", e.target.value as ProjectStatus)}
              >
                <option value="draft">Draft</option>
                <option value="published">Published</option>
              </AdminSelect>
            </AdminField>
            <AdminField label="Tags" hint="Comma separated">
              <AdminInput
                value={form.tags}
                onChange={(e) => setField("tags", e.target.value)}
                placeholder="coastal, masterplan"
              />
            </AdminField>
          </div>
        </Section>

        <Section title="Descriptions">
          <AdminField label="Hero Subtitle">
            <AdminTextarea
              rows={2}
              value={form.heroSubtitle}
              onChange={(e) => setField("heroSubtitle", e.target.value)}
            />
          </AdminField>
          <AdminField label="Short Description" required error={errors.shortDescription}>
            <AdminTextarea
              rows={3}
              value={form.shortDescription}
              onChange={(e) => setField("shortDescription", e.target.value)}
              placeholder="Shown on project cards and listing pages."
            />
          </AdminField>
          <AdminField label="Full Description">
            <AdminTextarea
              rows={6}
              value={form.fullDescription}
              onChange={(e) => setField("fullDescription", e.target.value)}
              placeholder="Detailed project description for the project page."
            />
          </AdminField>
          <div className="grid gap-5 sm:grid-cols-2">
            <AdminField label="Concept Title">
              <AdminInput
                value={form.conceptTitle}
                onChange={(e) => setField("conceptTitle", e.target.value)}
              />
            </AdminField>
            <AdminField label="Concept Description">
              <AdminTextarea
                rows={3}
                value={form.conceptDescription}
                onChange={(e) => setField("conceptDescription", e.target.value)}
              />
            </AdminField>
          </div>
        </Section>

        <Section title="Cover & Masterplan">
          <div className="grid gap-5 sm:grid-cols-2">
            <MediaUpload
              kind="image"
              value={form.heroImage}
              onChange={(url) => setField("heroImage", url)}
              onDeleteBlob={queueDelete}
              label="Cover Image"
              required
              error={errors.heroImage}
              hint="Upload from your computer or paste a URL."
            />
            <AdminField label="Cover Image Alt Text">
              <AdminInput
                value={form.heroAlt}
                onChange={(e) => setField("heroAlt", e.target.value)}
              />
            </AdminField>
            <MediaUpload
              kind="image"
              value={form.masterplanImage}
              onChange={(url) => setField("masterplanImage", url)}
              onDeleteBlob={queueDelete}
              label="Masterplan Image"
            />
            <AdminField label="Masterplan Alt Text">
              <AdminInput
                value={form.masterplanAlt}
                onChange={(e) => setField("masterplanAlt", e.target.value)}
              />
            </AdminField>
            <AdminField label="Masterplan Title">
              <AdminInput
                value={form.masterplanTitle}
                onChange={(e) => setField("masterplanTitle", e.target.value)}
              />
            </AdminField>
            <AdminField label="Masterplan Description">
              <AdminTextarea
                rows={3}
                value={form.masterplanDescription}
                onChange={(e) => setField("masterplanDescription", e.target.value)}
              />
            </AdminField>
          </div>
        </Section>

        <Section title="Roles, Software & Services">
          <AdminField label="Role" hint="Comma separated">
            <AdminInput
              value={form.role}
              onChange={(e) => setField("role", e.target.value)}
              placeholder="Landscape Architect, Concept Design"
            />
          </AdminField>
          <AdminField label="Software" hint="Comma separated">
            <AdminInput
              value={form.software}
              onChange={(e) => setField("software", e.target.value)}
              placeholder="SketchUp, Lumion"
            />
          </AdminField>
          <AdminField label="Services" hint="Comma separated">
            <AdminInput
              value={form.services}
              onChange={(e) => setField("services", e.target.value)}
              placeholder="Landscape Architecture, Master Planning"
            />
          </AdminField>
          <AdminField label="Highlights" hint="One per line">
            <AdminTextarea
              rows={5}
              value={form.highlights}
              onChange={(e) => setField("highlights", e.target.value)}
            />
          </AdminField>
        </Section>

        <Section title="Key Facts">
          {form.facts.map((fact, index) => (
            <div key={index} className="grid grid-cols-[1fr_1fr_auto] items-start gap-3">
              <AdminInput
                value={fact.label}
                onChange={(e) => {
                  const next = [...form.facts]
                  next[index] = { ...next[index], label: e.target.value }
                  setField("facts", next)
                }}
                placeholder="Label"
              />
              <AdminInput
                value={fact.value}
                onChange={(e) => {
                  const next = [...form.facts]
                  next[index] = { ...next[index], value: e.target.value }
                  setField("facts", next)
                }}
                placeholder="Value"
              />
              <button
                type="button"
                onClick={() => setField("facts", form.facts.filter((_, i) => i !== index))}
                className="flex size-10 items-center justify-center rounded-xl border border-destructive/20 text-destructive transition-colors hover:bg-destructive/[0.06]"
                aria-label="Remove fact"
              >
                <Trash2 className="size-4" />
              </button>
            </div>
          ))}
          <div>
            <AdminButton type="button" variant="outline" onClick={addFact}>
              <Plus className="size-4" />
              Add fact
            </AdminButton>
          </div>
        </Section>

        <Section title="Gallery">
          {form.gallery.map((item, index) => (
            <div
              key={index}
              className="rounded-2xl border border-foreground/[0.06] bg-foreground/[0.01] p-4"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <MediaUpload
                  kind="image"
                  value={item.src}
                  onChange={(url) => {
                    const next = [...form.gallery]
                    next[index] = { ...next[index], src: url }
                    setField("gallery", next)
                  }}
                  onDeleteBlob={queueDelete}
                  label="Image"
                  required
                />
                <AdminField label="Layout">
                  <AdminSelect
                    value={item.layout}
                    onChange={(e) => {
                      const next = [...form.gallery]
                      next[index] = { ...next[index], layout: e.target.value as GalleryItem["layout"] }
                      setField("gallery", next)
                    }}
                  >
                    <option value="standard">Standard</option>
                    <option value="wide">Wide</option>
                    <option value="full">Full</option>
                    <option value="portrait">Portrait</option>
                  </AdminSelect>
                </AdminField>
                <AdminField label="Title">
                  <AdminInput
                    value={item.title}
                    onChange={(e) => {
                      const next = [...form.gallery]
                      next[index] = { ...next[index], title: e.target.value }
                      setField("gallery", next)
                    }}
                  />
                </AdminField>
                <AdminField label="Alt Text">
                  <AdminInput
                    value={item.alt}
                    onChange={(e) => {
                      const next = [...form.gallery]
                      next[index] = { ...next[index], alt: e.target.value }
                      setField("gallery", next)
                    }}
                  />
                </AdminField>
                <div className="sm:col-span-2">
                  <AdminField label="Description">
                    <AdminTextarea
                      rows={2}
                      value={item.description}
                      onChange={(e) => {
                        const next = [...form.gallery]
                        next[index] = { ...next[index], description: e.target.value }
                        setField("gallery", next)
                      }}
                    />
                  </AdminField>
                </div>
              </div>
              <div className="mt-4 flex justify-end">
                <AdminButton
                  type="button"
                  variant="danger"
                  onClick={() => {
                    queueDelete(form.gallery[index]?.src ?? "")
                    setField("gallery", form.gallery.filter((_, i) => i !== index))
                  }}
                >
                  <Trash2 className="size-4" />
                  Remove image
                </AdminButton>
              </div>
            </div>
          ))}
          <div>
            <GalleryImageUploader
              onAddImages={(urls) =>
                setField("gallery", [
                  ...form.gallery,
                  ...urls.map((url) => ({
                    src: url,
                    alt: "",
                    title: "",
                    description: "",
                    layout: "standard" as GalleryItem["layout"],
                  })),
                ])
              }
            />
          </div>
          <div>
            <AdminButton type="button" variant="outline" onClick={addGallery}>
              <Plus className="size-4" />
              Add gallery image manually
            </AdminButton>
          </div>
        </Section>

        <Section title="Video">
          <label className="flex cursor-pointer items-center gap-3 text-sm text-foreground/80">
            <input
              type="checkbox"
              checked={form.mediaEnabled}
              onChange={(e) => setField("mediaEnabled", e.target.checked)}
              className="size-4 accent-[var(--primary)]"
            />
            This project has a project video
          </label>
          {form.mediaEnabled && (
            <div className="grid gap-5 sm:grid-cols-2">
              <MediaUpload
                kind="video"
                value={form.mediaSrc}
                onChange={(url) => setField("mediaSrc", url)}
                onDeleteBlob={queueDelete}
                label="Video Source"
                error={errors.media}
              />
              <MediaUpload
                kind="image"
                value={form.mediaPoster}
                onChange={(url) => setField("mediaPoster", url)}
                onDeleteBlob={queueDelete}
                label="Poster Image"
              />
              <AdminField label="Title">
                <AdminInput
                  value={form.mediaTitle}
                  onChange={(e) => setField("mediaTitle", e.target.value)}
                />
              </AdminField>
              <AdminField label="Description">
                <AdminTextarea
                  rows={2}
                  value={form.mediaDescription}
                  onChange={(e) => setField("mediaDescription", e.target.value)}
                />
              </AdminField>
            </div>
          )}
        </Section>

        <Section title="Presentation Board">
          <label className="flex cursor-pointer items-center gap-3 text-sm text-foreground/80">
            <input
              type="checkbox"
              checked={form.presentationEnabled}
              onChange={(e) => setField("presentationEnabled", e.target.checked)}
              className="size-4 accent-[var(--primary)]"
            />
            This project has a presentation board
          </label>
          {form.presentationEnabled && (
            <div className="grid gap-5 sm:grid-cols-2">
              <MediaUpload
                kind="image"
                value={form.presentationSrc}
                onChange={(url) => setField("presentationSrc", url)}
                onDeleteBlob={queueDelete}
                label="Board Image"
                error={errors.presentationBoard}
              />
              <AdminField label="Title">
                <AdminInput
                  value={form.presentationTitle}
                  onChange={(e) => setField("presentationTitle", e.target.value)}
                />
              </AdminField>
              <div className="sm:col-span-2">
                <AdminField label="Description">
                  <AdminTextarea
                    rows={2}
                    value={form.presentationDescription}
                    onChange={(e) => setField("presentationDescription", e.target.value)}
                  />
                </AdminField>
              </div>
            </div>
          )}
        </Section>

        <Section title="Documents">
          <MediaUpload
            kind="pdf"
            value={form.pdfFile}
            onChange={(url) => setField("pdfFile", url)}
            onDeleteBlob={queueDelete}
            label="Presentation PDF"
            hint="Upload a PDF from your computer or paste a URL."
          />
        </Section>

        <div className="flex justify-end">
          <AdminButton type="submit" disabled={saving}>
            {saving ? (
              <>
                <Loader2 className="size-4 animate-spin" />
                Saving…
              </>
            ) : (
              <>
                <Save className="size-4" />
                Save Project
              </>
            )}
          </AdminButton>
        </div>
      </div>
    </form>
  )
}
