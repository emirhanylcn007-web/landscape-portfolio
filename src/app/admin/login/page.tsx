import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Suspense } from "react"
import { ArrowLeft } from "lucide-react"
import LogoIconTransparent from "@/../public/brand/ey-icon-transparent.svg"
import { LoginForm } from "@/components/admin/login-form"
import { siteConfig } from "@/lib/constants"

export const metadata: Metadata = {
  title: "Admin Sign In",
  robots: { index: false, follow: false },
}

export default function AdminLoginPage() {
  return (
    <div translate="no" className="flex min-h-screen w-full items-center justify-center bg-background px-6 py-16">
      <div className="w-full max-w-md">
        <div className="mb-10 flex flex-col items-center text-center">
          <div className="flex size-16 items-center justify-center rounded-2xl border border-foreground/[0.06] bg-card">
            <Image
              src={LogoIconTransparent}
              alt="EY Landscape Architecture"
              className="h-9 w-auto"
            />
          </div>
          <span className="mt-6 font-mono text-[0.6875rem] font-semibold uppercase tracking-[0.3em] text-muted-foreground/55">
            Admin Panel
          </span>
          <h1 className="mt-3 font-serif text-3xl font-semibold tracking-[-0.02em] text-foreground">
            {siteConfig.name} — Sign In
          </h1>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground/70">
            Authorized access only. Sign in to manage projects and contact
            messages.
          </p>
        </div>

        <div className="rounded-2xl border border-foreground/[0.06] bg-card p-7 shadow-[0_1px_0_rgba(0,0,0,0.02)]">
          <Suspense
            fallback={
              <div className="flex h-72 items-center justify-center text-sm text-muted-foreground">
                Loading…
              </div>
            }
          >
            <LoginForm />
          </Suspense>
        </div>

        <div className="mt-8 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground/60 transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-4" />
            Back to website
          </Link>
        </div>
      </div>
    </div>
  )
}
