"use client"

import { useRef } from "react"
import { motion, useInView } from "motion/react"
import Link from "next/link"
import Image from "next/image"
import { ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"
import type { Project } from "@/types"

export function ProjectCard({
  project,
  index = 0,
}: {
  project: Project
  index?: number
}) {
  const cardRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(cardRef, { once: true, margin: "-60px" })
  const reversed = index % 2 === 1

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.8,
        delay: 0.05,
        ease: [0.33, 1, 0.68, 1],
      }}
      className="border-t border-foreground/[0.06] pt-10 md:pt-14"
    >
      <Link
        href={`/projects/${project.slug}`}
        aria-label={`View project: ${project.title}`}
        className="group grid items-center gap-8 md:grid-cols-12 md:gap-10 lg:gap-16"
      >
        <div className={cn("md:col-span-7", reversed && "md:order-2")}>
          <div className="relative overflow-hidden rounded-2xl">
            <div className="relative aspect-[16/9] w-full bg-foreground/[0.02] sm:aspect-[16/10]">
              <Image
                src={project.heroImage}
                alt={project.heroAlt}
                fill
                sizes="(max-width: 768px) 100vw, 60vw"
                className="object-cover transition-transform duration-1000 ease-[cubic-bezier(0.33,1,0.68,1)] group-hover:scale-[1.03]"
                priority={index === 0}
              />
            </div>
            <div
              className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-foreground/[0.05]"
              aria-hidden="true"
            />
          </div>
        </div>

        <div className={cn("md:col-span-5", reversed && "md:order-1")}>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="font-mono text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-muted-foreground/55">
              {project.category}
            </span>
            <span
              className="block size-[3px] rounded-full bg-foreground/[0.1]"
              aria-hidden="true"
            />
            <span className="font-mono text-[0.6875rem] font-medium tracking-[0.16em] text-muted-foreground/40">
              {project.projectNumber}
            </span>
          </div>

          <h3 className="mt-6 font-serif text-[2rem] font-semibold leading-[1.08] tracking-[-0.02em] text-foreground md:text-[2.5rem] lg:text-[3rem]">
            {project.shortTitle}
          </h3>

          <p className="mt-6 max-w-[52ch] text-[0.9375rem] leading-[1.7] text-muted-foreground/70 md:text-[1rem]">
            {project.shortDescription}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[0.6875rem] font-medium tracking-[0.16em] text-muted-foreground/45">
            <span>{project.location}</span>
            <span
              className="block size-[3px] rounded-full bg-foreground/[0.1]"
              aria-hidden="true"
            />
            <span>{project.year}</span>
            <span
              className="block size-[3px] rounded-full bg-foreground/[0.1]"
              aria-hidden="true"
            />
            <span>{project.area}</span>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-2">
            {project.software.slice(0, 3).map((tool) => (
              <span
                key={tool}
                className="inline-flex items-center rounded-full border border-foreground/[0.06] bg-foreground/[0.02] px-3 py-1 font-mono text-[0.625rem] font-medium tracking-wider text-muted-foreground/60"
              >
                {tool}
              </span>
            ))}
          </div>

          <span className="mt-10 inline-flex items-center gap-2 text-[0.9375rem] font-medium text-foreground/45 transition-colors duration-300 group-hover:text-foreground/75">
            View Project
            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
          </span>
        </div>
      </Link>
    </motion.div>
  )
}
