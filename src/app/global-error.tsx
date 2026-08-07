"use client"

import { AlertTriangle, RefreshCw } from "lucide-react"

export default function GlobalError({
  error,
  unstable_retry,
}: {
  error: Error & { digest?: string }
  unstable_retry: () => void
}) {
  console.error("Uncaught global error", error)

  return (
    <html lang="en" translate="no">
      <body className="flex min-h-screen flex-col items-center justify-center bg-background px-6 font-sans text-foreground antialiased">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-destructive/20 bg-destructive/[0.04] px-4 py-1.5 font-mono text-[0.6875rem] font-semibold uppercase tracking-[0.3em] text-destructive">
            <AlertTriangle className="size-3.5" />
            Error
          </span>
          <h1 className="mt-8 font-serif text-[2.75rem] font-semibold leading-[1.04] tracking-[-0.025em] text-foreground md:text-[3.75rem]">
            Something went wrong
          </h1>
          <p className="mt-6 mx-auto max-w-md text-[0.9375rem] leading-[1.7] text-muted-foreground/75">
            An unexpected error occurred. Please try again.
          </p>
          <button
            onClick={unstable_retry}
            className="mt-10 inline-flex h-12 items-center gap-2.5 rounded-full bg-primary px-8 text-[0.9375rem] font-medium text-primary-foreground shadow-lg shadow-primary/10 transition-all duration-400 hover:bg-primary/90 hover:shadow-xl hover:shadow-primary/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            <RefreshCw className="size-4" />
            Try again
          </button>
        </div>
      </body>
    </html>
  )
}
