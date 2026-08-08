"use client"

import { useRef } from "react"
import {
  motion,
  useTransform,
  useScroll,
} from "motion/react"
import Link from "next/link"
import Image from "next/image"
import { ArrowDown, ArrowRight } from "lucide-react"

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  })

  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.04])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.4], [1, 0])
  const contentY = useTransform(scrollYProgress, [0, 0.4], [0, 28])

  return (
    <section
      ref={sectionRef}
      className="relative flex h-svh min-h-[680px] w-full overflow-hidden bg-foreground"
      aria-label="Hero"
    >
      <motion.div
        className="absolute inset-0 z-0"
        style={{ scale: imageScale }}
      >
        <Image
          src="/images/kizilay-camp/hero-render.jpg"
          alt="Aerial view of the Kızılay Camp coastal landscape project — accommodation, sports and recreational areas along the Lake Van shoreline"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
      </motion.div>

      <div
        className="absolute inset-0 z-[1]"
        style={{
          background:
            "linear-gradient(to bottom, rgba(11,14,14,0.44) 0%, rgba(11,14,14,0.52) 35%, rgba(11,14,14,0.6) 70%, rgba(11,14,14,0.68) 100%)",
        }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 z-[1]"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 0%, transparent 50%, rgba(11,14,14,0.2) 100%)",
        }}
        aria-hidden="true"
      />

      <motion.div
        style={{ opacity: contentOpacity, y: contentY }}
        className="relative z-10 flex w-full items-center"
      >
        <div className="mx-auto w-full max-w-[800px] px-6 sm:px-10 md:px-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.05,
              ease: [0.33, 1, 0.68, 1],
            }}
            className="mb-10 md:mb-12"
          >
            <span className="font-mono text-[0.6875rem] font-medium uppercase tracking-[0.4em] text-white/25">
              Landscape Architect &amp; Visual Designer
            </span>
          </motion.div>

          <div className="overflow-hidden pb-2">
            <motion.h1
              initial={{ y: "105%" }}
              animate={{ y: "0%" }}
              transition={{
                duration: 0.95,
                delay: 0.1,
                ease: [0.33, 1, 0.68, 1],
              }}
              className="font-serif text-[2.75rem] font-extralight leading-[0.94] tracking-[-0.025em] text-white sm:text-[4rem] md:text-[5.5rem] lg:text-[6rem]"
            >
              <span>Architecture that</span>
              <br />
              <span className="italic">belongs to the land</span>
            </motion.h1>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.4,
              ease: [0.33, 1, 0.68, 1],
            }}
            className="mt-12 max-w-[560px] text-[0.9375rem] leading-[1.75] text-white/50 md:mt-16 md:text-[1.0625rem]"
          >
            I approach landscape design with care, aiming to combine
            <br className="hidden sm:block" />
            aesthetics, functionality, environmental context, and
            <br className="hidden sm:block" />
            clear spatial experience.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.55,
              ease: [0.33, 1, 0.68, 1],
            }}
            className="mt-12 flex flex-wrap items-center gap-4 md:mt-16"
          >
            <Link
              href="/projects"
              className="group inline-flex h-14 items-center gap-2.5 rounded-full border border-white/20 bg-white/[0.08] px-8 text-[0.875rem] font-medium text-white backdrop-blur-md transition-all duration-300 hover:bg-white/[0.14] hover:border-white/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
            >
              View Projects
              <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <Link
              href="/contact"
              className="group inline-flex h-14 items-center rounded-full border border-white/[0.12] px-9 text-[0.875rem] font-medium text-white/45 transition-all duration-300 hover:border-white/[0.2] hover:text-white/75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/20 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
            >
              Contact
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              duration: 0.8,
              delay: 0.75,
              ease: [0.33, 1, 0.68, 1],
            }}
            className="mt-16 flex items-center gap-6 text-white/12 md:mt-20"
          >
            <span className="font-mono text-[0.75rem] font-medium leading-none tracking-wide">
              Landscape Architect
            </span>
            <span className="h-px w-10 bg-white/[0.06]" aria-hidden="true" />
            <span className="font-mono text-[0.75rem] font-medium leading-none tracking-wide">
              Graduated 2026
            </span>
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.0, delay: 1.0 }}
        style={{ opacity: contentOpacity }}
        className="pointer-events-none absolute bottom-10 left-1/2 z-10 -translate-x-1/2"
      >
        <div className="flex flex-col items-center gap-3">
          <motion.span
            animate={{ y: [0, 5, 0], opacity: [0.25, 0.7, 0.25] }}
            transition={{
              duration: 3.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="block"
          >
            <ArrowDown className="size-4 text-white/18" />
          </motion.span>
          <motion.span
            animate={{ scaleY: [0.3, 1, 0.3] }}
            transition={{
              duration: 3.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="block h-10 w-px origin-top bg-white/[0.05]"
          />
        </div>
      </motion.div>
    </section>
  )
}