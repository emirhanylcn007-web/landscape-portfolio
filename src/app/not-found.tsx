"use client"

import { motion } from "motion/react"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

export default function NotFound() {
  return (
    <section className="flex min-h-[calc(100vh-10rem)] items-center justify-center bg-background px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.33, 1, 0.68, 1] }}
        className="text-center"
      >
        <span className="font-mono text-[0.6875rem] font-semibold uppercase tracking-[0.3em] text-muted-foreground/50">
          404
        </span>
        <h1 className="mt-8 font-serif text-[2.75rem] font-semibold leading-[1.04] tracking-[-0.025em] text-foreground md:text-[3.75rem]">
          Page not found
        </h1>
        <p className="mt-6 max-w-md mx-auto text-[0.9375rem] leading-[1.7] text-muted-foreground/75">
          The page you&rsquo;re looking for doesn&rsquo;t exist or has been moved.
        </p>
        <Link
          href="/"
          className="mt-10 inline-flex h-12 items-center gap-2.5 rounded-full bg-primary px-8 text-[0.9375rem] font-medium text-primary-foreground shadow-lg shadow-primary/10 transition-all duration-400 hover:bg-primary/90 hover:shadow-xl hover:shadow-primary/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          <ArrowLeft className="size-4" />
          Back to Home
        </Link>
      </motion.div>
    </section>
  )
}