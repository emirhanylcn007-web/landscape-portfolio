"use client"

import { useRef } from "react"
import { motion, useInView } from "motion/react"
import { Monitor, Brush } from "lucide-react"
import { Container } from "@/components/ui/container"
import type { Project } from "@/types"

export function ProjectSoftwareServices({ project }: { project: Project }) {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" })

  return (
    <section className="relative w-full border-t border-foreground/[0.06] bg-background">
      <Container>
        <div ref={sectionRef} className="py-36 md:py-44 lg:py-56">
          <div className="grid gap-16 md:grid-cols-2 md:gap-14">
            {/* Software */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, ease: [0.33, 1, 0.68, 1] }}
            >
              <div className="flex items-center gap-3 mb-8">
                <Monitor className="size-4 text-muted-foreground/35" />
                <span className="font-mono text-[0.6875rem] font-semibold uppercase tracking-[0.3em] text-muted-foreground/50">
                  Software
                </span>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {project.software.map((tool, i) => (
                  <motion.span
                    key={tool}
                    initial={{ opacity: 0, y: 8 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{
                      duration: 0.4,
                      delay: 0.06 + i * 0.05,
                      ease: [0.33, 1, 0.68, 1],
                    }}
                    className="inline-flex items-center rounded-full border border-foreground/[0.06] bg-foreground/[0.015] px-4 py-2 text-[0.8125rem] font-medium text-foreground/60"
                  >
                    {tool}
                  </motion.span>
                ))}
              </div>
            </motion.div>

            {/* Services */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.33, 1, 0.68, 1] }}
            >
              <div className="flex items-center gap-3 mb-6">
                <Brush className="size-4 text-muted-foreground/35" />
                <span className="font-mono text-[0.6875rem] font-semibold uppercase tracking-[0.3em] text-muted-foreground/50">
                  Services
                </span>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {project.services.map((service, i) => (
                  <motion.span
                    key={service}
                    initial={{ opacity: 0, y: 8 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{
                      duration: 0.4,
                      delay: 0.06 + i * 0.05,
                      ease: [0.33, 1, 0.68, 1],
                    }}
                    className="inline-flex items-center rounded-full border border-foreground/[0.06] bg-foreground/[0.015] px-4 py-2 text-[0.8125rem] font-medium text-foreground/60"
                  >
                    {service}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </Container>
    </section>
  )
}