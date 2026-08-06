"use client"

import { useRef } from "react"
import { motion, useInView } from "motion/react"
import { Container } from "@/components/ui/container"
import type { Project } from "@/types"

export function ProjectOverview({ project }: { project: Project }) {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" })

  return (
    <section className="relative w-full border-t border-foreground/[0.06] bg-background" aria-labelledby="overview-heading">
      <Container>
        <div ref={sectionRef} className="py-36 md:py-44 lg:py-56">
          <div className="grid gap-16 md:grid-cols-12 md:gap-14">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, ease: [0.33, 1, 0.68, 1] }}
              className="md:col-span-5 lg:col-span-4"
            >
              <span className="mb-8 inline-block font-mono text-[0.6875rem] font-semibold uppercase tracking-[0.3em] text-muted-foreground/50">
                Overview
              </span>
              <h2 id="overview-heading" className="font-serif text-[1.75rem] font-semibold leading-[1.1] tracking-[-0.02em] text-foreground md:text-[2.25rem]">
                {project.conceptTitle}
              </h2>
              <div className="mt-8 h-px w-16 bg-foreground/[0.08]" />
              <p className="mt-8 max-w-sm text-[0.9375rem] leading-[1.7] text-muted-foreground/80 md:text-[1rem]">
                {project.conceptDescription}
              </p>

              <div className="mt-10 flex flex-wrap gap-2.5">
                {project.role.map((r) => (
                  <span
                    key={r}
                    className="inline-flex items-center rounded-full border border-foreground/[0.06] bg-foreground/[0.015] px-3.5 py-1.5 text-[0.75rem] font-medium text-foreground/55"
                  >
                    {r}
                  </span>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.12, ease: [0.33, 1, 0.68, 1] }}
              className="md:col-span-7 md:col-start-6"
            >
              <p className="max-w-[540px] text-[0.9375rem] leading-[1.8] text-foreground/75 md:text-[1rem]">
                {project.fullDescription}
              </p>
            </motion.div>
          </div>
        </div>
      </Container>
    </section>
  )
}