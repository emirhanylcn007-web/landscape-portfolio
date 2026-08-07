"use client"

import { useRef, useState, type DragEvent } from "react"
import { FileText, Film, Image as ImageIcon, Link2, Loader2, RefreshCw, Trash2, Upload } from "lucide-react"
import { cn } from "@/lib/utils"
import { AdminField, AdminInput } from "@/components/admin/ui"
import { MEDIA_KIND_CONFIG, type MediaKind } from "@/lib/admin/media"
import { uploadBlob, validateFile } from "@/lib/admin/uploads-client"

interface MediaUploadProps {
  kind: MediaKind
  value: string
  onChange: (url: string) => void
  onUploaded?: (url: string) => void
  onDeleteBlob?: (url: string) => void
  label?: string
  hint?: string
  error?: string
  required?: boolean
  urlPlaceholder?: string
  className?: string
}

const kindIcon: Record<MediaKind, typeof ImageIcon> = {
  image: ImageIcon,
  video: Film,
  pdf: FileText,
}

export function MediaUpload({
  kind,
  value,
  onChange,
  onUploaded,
  onDeleteBlob,
  label,
  hint,
  error,
  required,
  urlPlaceholder,
  className,
}: MediaUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [dragOver, setDragOver] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [progress, setProgress] = useState(0)
  const [urlMode, setUrlMode] = useState(false)
  const [localError, setLocalError] = useState("")

  const config = MEDIA_KIND_CONFIG[kind]
  const Icon = kindIcon[kind]
  const hasValue = value.trim().length > 0

  const handleFile = async (file: File) => {
    const validation = validateFile(kind, file)
    if (validation) {
      setLocalError(validation)
      return
    }
    setLocalError("")
    setUploading(true)
    setProgress(0)
    try {
      const url = await uploadBlob(kind, file, (percentage) => setProgress(percentage))
      onUploaded?.(url)
      if (isBlobUrlString(value) && value !== url) onDeleteBlob?.(value)
      onChange(url)
      if (inputRef.current) inputRef.current.value = ""
    } catch (err) {
      setLocalError(err instanceof Error ? err.message : "Upload failed.")
    } finally {
      setUploading(false)
    }
  }

  const onDrop = (e: DragEvent) => {
    e.preventDefault()
    setDragOver(false)
    const file = e.dataTransfer.files?.[0]
    if (file) void handleFile(file)
  }

  const clear = () => {
    if (isBlobUrlString(value)) onDeleteBlob?.(value)
    onChange("")
    if (inputRef.current) inputRef.current.value = ""
  }

  const content = (
    <div className={cn("relative", className)}>
      <input
        ref={inputRef}
        type="file"
        accept={config.accept.join(",")}
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0]
          if (file) void handleFile(file)
        }}
      />

      {uploading ? (
        <div className="rounded-2xl border border-foreground/[0.08] bg-foreground/[0.02] p-6">
          <div className="flex items-center gap-2 text-sm text-foreground/80">
            <Loader2 className="size-4 animate-spin" />
            Uploading {config.label.toLowerCase()}…
          </div>
          <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-foreground/[0.08]">
            <div
              className="h-full rounded-full bg-primary transition-all duration-150"
              style={{ width: `${Math.round(progress)}%` }}
            />
          </div>
          <p className="mt-2 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-muted-foreground">
            {Math.round(progress)}%
          </p>
        </div>
      ) : hasValue ? (
        <div className="rounded-2xl border border-foreground/[0.08] bg-foreground/[0.02] p-4">
          <div className="flex items-start gap-4">
            <div className="flex h-24 w-36 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-foreground/[0.06] bg-foreground/[0.03]">
              {kind === "image" ? (
                <img src={value} alt="" className="h-full w-full object-cover" />
              ) : kind === "video" ? (
                <video src={value} preload="metadata" className="h-full w-full object-cover" />
              ) : (
                <FileText className="size-6 text-muted-foreground" />
              )}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <Icon className="size-3.5 text-muted-foreground" />
                <span className="truncate font-mono text-[0.625rem] uppercase tracking-[0.14em] text-muted-foreground">
                  {config.label}
                </span>
              </div>
              <a
                href={value}
                target="_blank"
                rel="noreferrer"
                className="mt-1 block truncate text-sm text-foreground/80 underline-offset-2 hover:underline"
              >
                {value.replace(/^https?:\/\//, "")}
              </a>
              <div className="mt-3 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => inputRef.current?.click()}
                  className="inline-flex h-8 items-center gap-1.5 rounded-full border border-foreground/[0.1] px-3 text-xs font-medium text-foreground/75 transition-colors hover:border-foreground/[0.2] hover:text-foreground"
                >
                  <RefreshCw className="size-3.5" />
                  Replace
                </button>
                <button
                  type="button"
                  onClick={clear}
                  className="inline-flex h-8 items-center gap-1.5 rounded-full border border-destructive/30 px-3 text-xs font-medium text-destructive transition-colors hover:bg-destructive/[0.06]"
                >
                  <Trash2 className="size-3.5" />
                  Remove
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : urlMode ? (
        <div className="flex gap-2">
          <AdminInput
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={urlPlaceholder ?? "https://…"}
            autoFocus
          />
          <button
            type="button"
            onClick={() => setUrlMode(false)}
            className="shrink-0 rounded-xl border border-foreground/[0.08] px-3 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Cancel
          </button>
        </div>
      ) : (
        <div
          onDragOver={(e) => {
            e.preventDefault()
            setDragOver(true)
          }}
          onDragLeave={() => setDragOver(false)}
          onDrop={onDrop}
          onClick={() => inputRef.current?.click()}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") inputRef.current?.click()
          }}
          className={cn(
            "flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border border-dashed p-6 text-center transition-colors duration-300",
            dragOver
              ? "border-primary/40 bg-primary/[0.04]"
              : "border-foreground/[0.12] hover:border-foreground/[0.24] hover:bg-foreground/[0.02]"
          )}
        >
          <Upload className="size-5 text-muted-foreground" />
          <p className="text-sm text-foreground/80">
            Drop a {config.label.toLowerCase()} here or{" "}
            <span className="font-medium text-foreground">browse</span>
          </p>
          <p className="font-mono text-[0.625rem] uppercase tracking-[0.14em] text-muted-foreground/60">
            {config.accept.map((t) => t.replace("image/", "").replace("video/", "")).join(", ")} · max{" "}
            {config.maxSizeMB} MB
          </p>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              setUrlMode(true)
            }}
            className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <Link2 className="size-3.5" />
            Paste a URL instead
          </button>
        </div>
      )}

      {localError && <p className="mt-1.5 text-xs text-destructive">{localError}</p>}
    </div>
  )

  if (label) {
    return (
      <AdminField label={label} hint={hint} error={error} required={required}>
        {content}
      </AdminField>
    )
  }
  return content
}

function isBlobUrlString(value: string): boolean {
  return value.startsWith("https://") && value.includes(".public.blob.vercel-storage.com")
}

export interface GalleryUploadedFile {
  url: string
  name: string
}

interface GalleryImageUploaderProps {
  onAddImages: (urls: string[]) => void
}

export function GalleryImageUploader({ onAddImages }: GalleryImageUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [dragOver, setDragOver] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [progress, setProgress] = useState(0)
  const [localError, setLocalError] = useState("")

  const handleFiles = async (files: FileList | File[]) => {
    const list = Array.from(files).filter((f) => f.type.startsWith("image/"))
    if (list.length === 0) {
      setLocalError("Only image files are accepted.")
      return
    }
    setLocalError("")
    setUploading(true)
    const urls: string[] = []
    let index = 0
    try {
      for (const file of list) {
        const validation = validateFile("image", file)
        if (validation) {
          setLocalError(validation)
          break
        }
        const url = await uploadBlob("image", file, (percentage) =>
          setProgress((index + percentage / 100) / list.length * 100)
        )
        urls.push(url)
        index += 1
        setProgress((index / list.length) * 100)
      }
      if (urls.length > 0) onAddImages(urls)
    } catch (err) {
      setLocalError(err instanceof Error ? err.message : "Upload failed.")
    } finally {
      setUploading(false)
      if (inputRef.current) inputRef.current.value = ""
    }
  }

  return (
    <div>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        className="hidden"
        onChange={(e) => {
          if (e.target.files) void handleFiles(e.target.files)
        }}
      />
      <div
        onDragOver={(e) => {
          e.preventDefault()
          setDragOver(true)
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault()
          setDragOver(false)
          void handleFiles(e.dataTransfer.files)
        }}
        onClick={() => inputRef.current?.click()}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") inputRef.current?.click()
        }}
        className={cn(
          "flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border border-dashed p-6 text-center transition-colors duration-300",
          dragOver
            ? "border-primary/40 bg-primary/[0.04]"
            : "border-foreground/[0.12] hover:border-foreground/[0.24] hover:bg-foreground/[0.02]"
        )}
      >
        {uploading ? (
          <>
            <Loader2 className="size-5 animate-spin text-muted-foreground" />
            <p className="text-sm text-foreground/80">Uploading images…</p>
            <div className="mt-1 h-1.5 w-full max-w-xs overflow-hidden rounded-full bg-foreground/[0.08]">
              <div
                className="h-full rounded-full bg-primary transition-all duration-150"
                style={{ width: `${Math.round(progress)}%` }}
              />
            </div>
          </>
        ) : (
          <>
            <Upload className="size-5 text-muted-foreground" />
            <p className="text-sm text-foreground/80">
              Drop multiple images here or <span className="font-medium text-foreground">browse</span>
            </p>
            <p className="font-mono text-[0.625rem] uppercase tracking-[0.14em] text-muted-foreground/60">
              JPG, PNG, WebP · max {MEDIA_KIND_CONFIG.image.maxSizeMB} MB each
            </p>
          </>
        )}
      </div>
      {localError && <p className="mt-1.5 text-xs text-destructive">{localError}</p>}
    </div>
  )
}
