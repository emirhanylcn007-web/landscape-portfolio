"use client"

import { useRef } from "react"
import { motion, useInView } from "motion/react"
import Link from "next/link"
import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import type { Project } from "@/types"

export function ProjectNext({ project }: { project: Project }) {
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" })

  if (!project.nextProject) return null

  return (
    <section
      ref={sectionRef}
      className="relative w-full border-t border-foreground/[0.06] bg-background"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, ease: [0.33, 1, 0.68, 1] }}
        className="py-36 md:py-44 lg:py-56"
      >
        <div className="mx-auto max-w-[1600px] px-6 md:px-12 lg:px-24">
          <Link
            href={`/projects/${project.nextProject.slug}`}
            className="group relative block w-full overflow-hidden rounded-3xl select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            aria-label={`View next project: ${project.nextProject.title}`}
          >
            <div className="relative aspect-[16/7] w-full sm:aspect-[21/8] md:aspect-[21/7]">
              <Image
                src={project.nextProject.thumbnail}
                alt={project.nextProject.title}
                fill
                loading="lazy"
                sizes="100vw"
                className="object-cover transition-transform duration-1000 ease-[cubic-bezier(0.33,1,0.68,1)] group-hover:scale-[1.03]"
              />
            </div>

            <div
              className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-inset ring-white/[0.05]"
              aria-hidden="true"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-foreground/55 via-foreground/12 to-transparent" />

            {/* Content */}
            <div className="absolute inset-x-0 bottom-0 z-10 px-8 pb-10 md:px-12 md:pb-14 lg:px-16 lg:pb-16">
              <div className="flex items-end justify-between gap-6">
                <div>
                  <span className="block font-mono text-[0.6875rem] font-semibold uppercase tracking-[0.28em] text-white/30">
                    Next Project
                  </span>
                  <h2 className="mt-3 font-serif text-[1.75rem] font-semibold leading-[1.08] tracking-[-0.02em] text-white sm:text-[2.25rem] md:text-[3rem] lg:text-[3.5rem]">
                    {project.nextProject.title}
                  </h2>
                </div>

                <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-white/[0.08] backdrop-blur-md border border-white/[0.12] transition-all duration-300 group-hover:bg-white/[0.14] sm:size-14">
                  <ArrowUpRight className="size-4 text-white/85 sm:size-5" />
                </div>
              </div>
            </div>
          </Link>
        </div>
      </motion.div>
    </section>
  )
}