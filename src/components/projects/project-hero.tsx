"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform } from "motion/react"
import Image from "next/image"
import { ArrowDown } from "lucide-react"
import type { Project } from "@/types"

export function ProjectHero({ project }: { project: Project }) {
  const sectionRef = useRef<HTMLElement>(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  })

  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.03])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.35], [1, 0])
  const contentY = useTransform(scrollYProgress, [0, 0.35], [0, 24])

  const is80s = project.bridgeLength

  return (
    <section
      ref={sectionRef}
      className="relative flex h-svh min-h-[640px] w-full overflow-hidden bg-foreground"
      aria-label={`${project.title} hero`}
    >
      <motion.div className="absolute inset-0 z-0" style={{ scale: imageScale }}>
        <Image
          src={project.heroImage}
          alt={project.heroAlt}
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
            "linear-gradient(to bottom, rgba(11,14,14,0.42) 0%, rgba(11,14,14,0.5) 35%, rgba(11,14,14,0.58) 70%, rgba(11,14,14,0.62) 100%)",
        }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 z-[1]"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 0%, transparent 50%, rgba(11,14,14,0.18) 100%)",
        }}
        aria-hidden="true"
      />

      {is80s && (
        <div
          className="absolute inset-0 z-[1]"
          style={{
            background:
              "linear-gradient(to bottom, rgba(11,14,14,0.72) 0%, rgba(11,14,14,0.58) 30%, rgba(11,14,14,0.28) 60%, transparent 85%)",
          }}
          aria-hidden="true"
        />
      )}

      <motion.div
        style={{ opacity: contentOpacity, y: contentY }}
        className="relative z-20 flex w-full items-center"
      >
        <div className="mx-auto w-full max-w-[840px] px-6 sm:px-10 md:px-12">
          <motion.span
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.05, ease: [0.33, 1, 0.68, 1] }}
            className="mb-10 inline-block font-mono text-[0.6875rem] font-medium tracking-[0.32em] text-white/28"
          >
            Project {project.projectNumber}
          </motion.span>

          <div className="overflow-hidden pb-2">
            <motion.h1
              initial={{ y: "105%" }}
              animate={{ y: "0%" }}
              transition={{
                duration: 0.9,
                delay: 0.1,
                ease: [0.33, 1, 0.68, 1],
              }}
              className="font-serif text-[2.75rem] font-extralight leading-[0.94] tracking-[-0.025em] text-white sm:text-[4rem] md:text-[5rem] lg:text-[5.5rem]"
            >
              {project.title}
            </motion.h1>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.28,
              ease: [0.33, 1, 0.68, 1],
            }}
            className="mt-8 max-w-[560px] text-[0.9375rem] leading-[1.7] text-white/45 md:text-[1.0625rem]"
          >
            {project.heroSubtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              duration: 0.8,
              delay: 0.45,
              ease: [0.33, 1, 0.68, 1],
            }}
            className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-2"
          >
            <span className="font-mono text-[0.75rem] font-medium tracking-wide text-white/28">
              {project.location}
            </span>
            <span className="h-3 w-px bg-white/[0.06]" aria-hidden="true" />
            <span className="font-mono text-[0.75rem] font-medium tracking-wide text-white/28">
              {project.year}
            </span>
            <span className="h-3 w-px bg-white/[0.06]" aria-hidden="true" />
            <span className="font-mono text-[0.75rem] font-medium tracking-wide text-white/28">
              {project.category}
            </span>
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.9, delay: 0.9 }}
        style={{ opacity: contentOpacity }}
        className="pointer-events-none absolute bottom-10 left-1/2 z-10 -translate-x-1/2"
      >
        <div className="flex flex-col items-center gap-3">
          <motion.span
            animate={{ y: [0, 4, 0], opacity: [0.25, 0.65, 0.25] }}
            transition={{
              duration: 3.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="block"
          >
            <ArrowDown className="size-4 text-white/16" />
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