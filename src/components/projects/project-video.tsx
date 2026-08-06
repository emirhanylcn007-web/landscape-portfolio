"use client"

import { useRef } from "react"
import { motion, useInView } from "motion/react"
import { Container } from "@/components/ui/container"
import type { Project } from "@/types"

export function ProjectVideo({ project }: { project: Project }) {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" })

  if (!project.media) return null

  return (
    <section className="relative w-full border-t border-foreground/[0.06] bg-background">
      <Container>
        <motion.div
          ref={sectionRef}
          initial={{ opacity: 0, y: 12 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.33, 1, 0.68, 1] }}
          className="mb-20 pt-36 md:mb-28 md:pt-44 lg:pt-56"
        >
          <span className="mb-8 inline-block font-mono text-[0.6875rem] font-semibold uppercase tracking-[0.3em] text-muted-foreground/50">
            Project Experience
          </span>
          <h2 className="font-serif text-[2.25rem] font-semibold leading-[1.04] tracking-[-0.025em] text-foreground md:text-[2.75rem] lg:text-[3.25rem]">
            {project.media.title}
          </h2>
          <p className="mt-6 max-w-2xl text-[0.9375rem] leading-[1.7] text-muted-foreground/80 md:text-[1rem]">
            {project.media.description}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.33, 1, 0.68, 1] }}
          className="mx-auto max-w-5xl overflow-hidden rounded-2xl pb-36 md:pb-44 lg:pb-56"
        >
          <video
            src={project.media.src}
            poster={project.media.poster}
            preload="metadata"
            playsInline
            controls
            className="w-full h-auto rounded-2xl"
            aria-label={project.media.title}
          />
        </motion.div>
      </Container>
    </section>
  )
}