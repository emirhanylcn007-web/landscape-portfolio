"use client"

import { useRef } from "react"
import { motion, useInView } from "motion/react"
import { Container } from "@/components/ui/container"
import type { Project } from "@/types"

export function ProjectFacts({ project }: { project: Project }) {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" })

  return (
    <section className="relative w-full border-t border-foreground/[0.06] bg-background" aria-labelledby="facts-heading">
      <Container>
        <div ref={sectionRef} className="py-36 md:py-44 lg:py-56">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: [0.33, 1, 0.68, 1] }}
            className="mb-20 md:mb-28"
          >
            <span className="mb-8 inline-block font-mono text-[0.6875rem] font-semibold uppercase tracking-[0.3em] text-muted-foreground/50">
              Key Facts
            </span>
            <h2 id="facts-heading" className="font-serif text-[2.25rem] font-semibold leading-[1.06] tracking-[-0.025em] text-foreground md:text-[2.75rem]">
              Project Details
            </h2>
          </motion.div>

          <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {project.facts.map((fact, i) => (
              <motion.div
                key={fact.label}
                initial={{ opacity: 0, y: 18 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.4,
                  delay: 0.06 + i * 0.04,
                  ease: [0.33, 1, 0.68, 1],
                }}
              >
                <div className="h-px w-full bg-foreground/[0.08]" />
                <span className="mt-5 block font-serif text-[1.75rem] font-semibold leading-none tracking-[-0.01em] text-foreground md:text-[2rem]">
                  {fact.value}
                </span>
                <span className="mt-2 block font-mono text-[0.625rem] font-medium uppercase tracking-[0.16em] text-muted-foreground/50">
                  {fact.label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}