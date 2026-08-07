import { Loader2 } from "lucide-react"

export default function Loading() {
  return (
    <section className="flex min-h-[calc(100vh-10rem)] items-center justify-center bg-background px-6">
      <div className="flex flex-col items-center gap-4">
        <Loader2 className="size-6 animate-spin text-foreground/40" />
        <span className="font-mono text-[0.6875rem] font-semibold uppercase tracking-[0.3em] text-muted-foreground/50">
          Loading
        </span>
      </div>
    </section>
  )
}
