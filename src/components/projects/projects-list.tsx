"use client"

import { useRef } from "react"
import { motion, useInView } from "motion/react"
import { Tag, Calendar } from "lucide-react"
import { Container } from "@/components/ui/container"
import { ProjectCard } from "@/components/projects/project-card"
import type { Project } from "@/types"

export function ProjectsList({ projects }: { projects: Project[] }) {
  const headingRef = useRef<HTMLDivElement>(null)
  const headingInView = useInView(headingRef, { once: true, margin: "-80px" })

  const uniqueCategories = [...new Set(projects.map((p) => p.category))]
  const yearRange = [...new Set(projects.map((p) => p.year))].sort()

  return (
    <section className="relative w-full bg-background" aria-labelledby="projects-heading">
      <Container>
        <div className="pb-36 pt-36 md:pb-44 md:pt-44 lg:pb-56 lg:pt-52">

          <motion.div
            ref={headingRef}
            initial={{ opacity: 0, y: 24 }}
            animate={headingInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.33, 1, 0.68, 1] }}
            className="mb-20 md:mb-28 lg:mb-32"
          >
            <span className="mb-8 inline-block font-mono text-[0.6875rem] font-semibold uppercase tracking-[0.32em] text-muted-foreground/55">
              Portfolio
            </span>
            <h1 id="projects-heading" className="font-serif text-[2.75rem] font-semibold leading-[1.02] tracking-[-0.025em] text-foreground md:text-[3.75rem] lg:text-[4.5rem]">
              Projects
            </h1>
            <p className="mt-8 max-w-[540px] text-[0.9375rem] leading-[1.7] text-muted-foreground/75 md:text-[1.0625rem]">
              A curated selection of academic landscape architecture projects, master
              planning studies, visualizations, and design explorations.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={headingInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.33, 1, 0.68, 1] }}
            className="mb-16 flex flex-wrap items-center gap-x-8 gap-y-4 border-b border-foreground/[0.05] pb-10 md:pb-12"
          >
            <div className="flex items-center gap-2.5">
              <span className="font-mono text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-muted-foreground/50">
                {projects.length} {projects.length === 1 ? "Project" : "Projects"}
              </span>
            </div>
            <span className="h-4 w-px bg-foreground/[0.06]" aria-hidden="true" />

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <div className="flex items-center gap-2.5">
                <Tag className="size-3 text-muted-foreground/30" />
                <span className="font-mono text-[0.6875rem] font-medium tracking-[0.14em] text-muted-foreground/40">
                  {uniqueCategories.join(" &middot; ")}
                </span>
              </div>
            </div>
            <span className="h-4 w-px bg-foreground/[0.06]" aria-hidden="true" />

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <div className="flex items-center gap-2.5">
                <Calendar className="size-3 text-muted-foreground/30" />
                <span className="font-mono text-[0.6875rem] font-medium tracking-[0.14em] text-muted-foreground/40">
                  {yearRange.join(", ")}
                </span>
              </div>
            </div>
          </motion.div>

          <div className="space-y-24 md:space-y-32 lg:space-y-40">
            {projects.map((project, i) => (
              <ProjectCard key={project.slug} project={project} index={i} />
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}