"use client"

import { useRef } from "react"
import { motion, useInView } from "motion/react"
import Image from "next/image"
import { Container } from "@/components/ui/container"
import type { Project } from "@/types"

export function ProjectMasterplan({ project }: { project: Project }) {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" })

  if (!project.masterplanImage) return null

  return (
    <section className="relative w-full border-t border-foreground/[0.06] bg-background">
      <Container>
        <div ref={sectionRef} className="py-36 md:py-44 lg:py-56">
          <div className="grid gap-14 md:grid-cols-12 md:gap-10">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, ease: [0.33, 1, 0.68, 1] }}
              className="md:col-span-5 lg:col-span-4"
            >
              <span className="mb-8 inline-block font-mono text-[0.6875rem] font-semibold uppercase tracking-[0.3em] text-muted-foreground/50">
                Master Plan
              </span>
              <h2 className="font-serif text-[1.75rem] font-semibold leading-[1.16] tracking-[-0.02em] text-foreground md:text-[2.25rem]">
                {project.masterplanTitle || "Master Plan"}
              </h2>
              <div className="mt-8 h-px w-16 bg-foreground/[0.08]" />
              {project.masterplanDescription && (
                <p className="mt-8 max-w-sm text-[0.9375rem] leading-[1.7] text-muted-foreground/80 md:text-[1rem]">
                  {project.masterplanDescription}
                </p>
              )}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.15, ease: [0.33, 1, 0.68, 1] }}
              className="md:col-span-7"
            >
              <div className="overflow-hidden rounded-2xl bg-foreground/[0.02]">
                <Image
                  src={project.masterplanImage}
                  alt={project.masterplanAlt || "Master plan"}
                  width={1920}
                  height={1080}
                  loading="lazy"
                  className="w-full h-auto"
                  sizes="(max-width: 768px) 100vw, 60vw"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </Container>
    </section>
  )
}