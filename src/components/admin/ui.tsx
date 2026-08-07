import type { ButtonHTMLAttributes, InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from "react"
import { cn } from "@/lib/utils"

const inputBase =
  "w-full rounded-xl border border-foreground/[0.08] bg-foreground/[0.02] px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/40 outline-none transition-colors duration-300 focus:border-foreground/[0.18] focus:bg-foreground/[0.03] focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50"

export function AdminInput({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return <input className={cn(inputBase, className)} {...props} />
}

export function AdminTextarea({ className, ...props }: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea className={cn(inputBase, "resize-none", className)} {...props} />
}

export function AdminSelect({ className, children, ...props }: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select className={cn(inputBase, "cursor-pointer", className)} {...props}>
      {children}
    </select>
  )
}

export function AdminButton({
  variant = "primary",
  className,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "outline" | "ghost" | "danger"
}) {
  return (
    <button
      className={cn(
        "inline-flex h-10 items-center justify-center gap-2 rounded-full px-5 text-sm font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
        variant === "primary" &&
          "bg-primary text-primary-foreground shadow-md shadow-primary/[0.08] hover:bg-primary/90",
        variant === "outline" &&
          "border border-foreground/[0.1] bg-transparent text-foreground/75 hover:border-foreground/[0.2] hover:text-foreground",
        variant === "ghost" &&
          "bg-transparent text-foreground/60 hover:bg-foreground/[0.05] hover:text-foreground",
        variant === "danger" &&
          "border border-destructive/30 bg-destructive/[0.06] text-destructive hover:bg-destructive/10",
        className
      )}
      {...props}
    />
  )
}

export function AdminField({
  label,
  htmlFor,
  hint,
  required,
  error,
  children,
}: {
  label: string
  htmlFor?: string
  hint?: string
  required?: boolean
  error?: string
  children: ReactNode
}) {
  return (
    <div>
      <label
        htmlFor={htmlFor}
        className="mb-2 block font-mono text-[0.625rem] font-semibold uppercase tracking-[0.16em] text-muted-foreground"
      >
        {label} {required && <span className="text-destructive">*</span>}
      </label>
      {children}
      {error && <p className="mt-1.5 text-xs text-destructive">{error}</p>}
      {hint && !error && (
        <p className="mt-1.5 text-xs text-muted-foreground/50">{hint}</p>
      )}
    </div>
  )
}

export function AdminBadge({
  tone = "neutral",
  children,
}: {
  tone?: "neutral" | "success" | "warning" | "danger"
  children: ReactNode
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[0.625rem] font-semibold uppercase tracking-[0.14em]",
        tone === "neutral" && "border-foreground/[0.08] bg-foreground/[0.03] text-muted-foreground",
        tone === "success" && "border-primary/20 bg-primary/[0.06] text-primary",
        tone === "warning" && "border-gold/25 bg-gold/[0.07] text-gold",
        tone === "danger" && "border-destructive/25 bg-destructive/[0.06] text-destructive"
      )}
    >
      {children}
    </span>
  )
}

export function AdminCard({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-foreground/[0.06] bg-card p-6 shadow-[0_1px_0_rgba(0,0,0,0.02)]",
        className
      )}
    >
      {children}
    </div>
  )
}

export function AdminPageHeader({
  title,
  description,
  actions,
}: {
  title: string
  description?: string
  actions?: ReactNode
}) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="font-serif text-3xl font-semibold tracking-[-0.02em] text-foreground md:text-4xl">
          {title}
        </h1>
        {description && (
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground/75">
            {description}
          </p>
        )}
      </div>
      {actions && <div className="flex items-center gap-3">{actions}</div>}
    </div>
  )
}

export function StatCard({
  label,
  value,
  hint,
}: {
  label: string
  value: ReactNode
  hint?: string
}) {
  return (
    <AdminCard>
      <span className="block font-mono text-[0.625rem] font-semibold uppercase tracking-[0.16em] text-muted-foreground/55">
        {label}
      </span>
      <div className="mt-3 font-serif text-4xl font-semibold tracking-[-0.02em] text-foreground">
        {value}
      </div>
      {hint && <p className="mt-2 text-xs text-muted-foreground/60">{hint}</p>}
    </AdminCard>
  )
}
