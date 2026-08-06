"use client"

import { useRef } from "react"
import { motion, useInView } from "motion/react"
import { Container } from "@/components/ui/container"
import type { Project } from "@/types"

export function ProjectHighlights({ project }: { project: Project }) {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" })

  return (
    <section className="relative w-full border-t border-foreground/[0.06] bg-background" aria-labelledby="highlights-heading">
      <Container>
        <div ref={sectionRef} className="py-36 md:py-44 lg:py-56">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: [0.33, 1, 0.68, 1] }}
            className="mb-20 md:mb-28"
          >
            <span className="mb-8 inline-block font-mono text-[0.6875rem] font-semibold uppercase tracking-[0.3em] text-muted-foreground/50">
              Design Approach
            </span>
            <h2 id="highlights-heading" className="font-serif text-[2.25rem] font-semibold leading-[1.06] tracking-[-0.025em] text-foreground md:text-[2.75rem]">
              Project Highlights
            </h2>
          </motion.div>

          <div className="grid gap-x-8 gap-y-0 md:grid-cols-2 md:gap-x-14 lg:gap-x-20">
            {project.highlights.map((highlight, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.4,
                  delay: 0.06 + i * 0.04,
                  ease: [0.33, 1, 0.68, 1],
                }}
              >
                <div className="flex items-start gap-5 py-5 border-t border-foreground/[0.05]">
                  <span className="mt-0.5 shrink-0 font-mono text-[0.75rem] font-semibold tracking-[0.12em] text-muted-foreground/35">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[0.9375rem] leading-[1.65] text-foreground/75 md:text-[1rem]">
                    {highlight}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}