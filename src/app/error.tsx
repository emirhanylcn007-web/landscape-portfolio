"use client"

import { useEffect } from "react"
import { AlertTriangle, RefreshCw, ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function ErrorPage({
  error,
  unstable_retry,
}: {
  error: Error & { digest?: string }
  unstable_retry: () => void
}) {
  useEffect(() => {
    console.error("Uncaught page error", error)
  }, [error])

  return (
    <section className="flex min-h-[calc(100vh-10rem)] items-center justify-center bg-background px-6">
      <div className="text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-destructive/20 bg-destructive/[0.04] px-4 py-1.5 font-mono text-[0.6875rem] font-semibold uppercase tracking-[0.3em] text-destructive">
          <AlertTriangle className="size-3.5" />
          Error
        </span>
        <h1 className="mt-8 font-serif text-[2.75rem] font-semibold leading-[1.04] tracking-[-0.025em] text-foreground md:text-[3.75rem]">
          Something went wrong
        </h1>
        <p className="mt-6 mx-auto max-w-md text-[0.9375rem] leading-[1.7] text-muted-foreground/75">
          An unexpected error occurred while loading this page. Please try
          again.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <button
            onClick={unstable_retry}
            className="inline-flex h-12 items-center gap-2.5 rounded-full bg-primary px-8 text-[0.9375rem] font-medium text-primary-foreground shadow-lg shadow-primary/10 transition-all duration-400 hover:bg-primary/90 hover:shadow-xl hover:shadow-primary/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            <RefreshCw className="size-4" />
            Try again
          </button>
          <Link
            href="/"
            className="inline-flex h-12 items-center gap-2.5 rounded-full border border-foreground/[0.1] px-8 text-[0.9375rem] font-medium text-foreground/60 transition-all duration-300 hover:border-foreground/[0.18] hover:text-foreground/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            <ArrowLeft className="size-4" />
            Back to Home
          </Link>
        </div>
      </div>
    </section>
  )
}
