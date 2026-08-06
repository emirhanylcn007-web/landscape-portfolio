"use client"

import { useRef } from "react"
import { motion, useInView } from "motion/react"
import Link from "next/link"
import Image from "next/image"
import { ArrowRight } from "lucide-react"
import { Container } from "@/components/ui/container"
import { projects } from "@/data/projects"
import type { Project } from "@/types"

const featuredSlugs = ["kizilay-camp", "80s-coastal-park"]
const featured = projects.filter((p) => featuredSlugs.includes(p.slug))

function FeaturedCard({
  project,
  index,
}: {
  project: Project
  index: number
}) {
  const cardRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(cardRef, { once: true, margin: "-80px" })

  const isLightImage = index === 1

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 48 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.8,
        delay: 0.08 + index * 0.12,
        ease: [0.33, 1, 0.68, 1],
      }}
    >
      <Link
        href={`/projects/${project.slug}`}
        aria-label={`View project: ${project.title}`}
        className="group relative flex h-[420px] overflow-hidden rounded-2xl sm:h-[480px] md:h-[560px]"
      >
        <Image
          src={project.heroImage}
          alt={project.heroAlt}
          fill
          sizes="(max-width: 768px) 100vw, 100vw"
          className="object-cover transition-transform duration-1000 ease-[cubic-bezier(0.33,1,0.68,1)] group-hover:scale-[1.03]"
          priority={index === 0}
        />

        <div
          className={`pointer-events-none absolute inset-0 ${
            isLightImage
              ? "bg-gradient-to-t from-black/78 via-black/36 to-black/6"
              : "bg-gradient-to-t from-black/70 via-black/30 to-black/5"
          }`}
        />

        <div className="absolute inset-0 flex flex-col justify-end p-7 sm:p-10 md:p-12">
          <span className="mb-3 inline-flex self-start rounded-full border border-white/[0.14] bg-black/28 px-3 py-1 font-mono text-[0.625rem] font-medium uppercase tracking-[0.18em] text-white/75 backdrop-blur-md">
            {project.category}
          </span>

          <h3 className="mb-4 font-serif text-[1.875rem] font-semibold leading-[1.08] tracking-[-0.02em] text-white sm:text-[2.5rem] md:text-[3.25rem]">
            {project.shortTitle}
          </h3>

          <p className="mb-1.5 max-w-[52ch] text-[0.875rem] leading-[1.65] text-white/75 sm:text-[0.9375rem]">
            {project.shortDescription}
          </p>

          <div className="mb-6 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[0.6875rem] font-medium tracking-[0.16em] text-white/50">
            <span>{project.location}</span>
            <span className="text-white/25">&middot;</span>
            <span>{project.year}</span>
          </div>

          <span className="inline-flex w-fit items-center gap-2 border-b border-white/25 pb-1 text-[0.875rem] font-medium text-white/80 transition-colors duration-300 group-hover:border-white/70 group-hover:text-white">
            View Project
            <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </span>
        </div>
      </Link>
    </motion.div>
  )
}

export function FeaturedProjects() {
  const headingRef = useRef<HTMLDivElement>(null)
  const headingInView = useInView(headingRef, { once: true, margin: "-80px" })

  return (
    <section id="projects" className="relative w-full bg-background">
      <Container spacing="loose">
        <div className="py-36 md:py-44 lg:py-56">
          <motion.div
            ref={headingRef}
            initial={{ opacity: 0, y: 24 }}
            animate={headingInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.33, 1, 0.68, 1] }}
            className="mb-28 md:mb-36 lg:mb-44"
          >
            <span className="mb-8 inline-block font-mono text-[0.6875rem] font-semibold uppercase tracking-[0.32em] text-muted-foreground/55">
              Selected Work
            </span>
            <h2 className="max-w-[16ch] font-serif text-[2.75rem] font-semibold leading-[1.02] tracking-[-0.025em] text-foreground md:text-[4rem] lg:text-[4.5rem]">
              Featured Projects
            </h2>
          </motion.div>

          <div className="flex flex-col gap-y-12 sm:gap-y-16 md:gap-y-20">
            {featured.map((project, i) => (
              <FeaturedCard
                key={project.slug}
                project={project}
                index={i}
              />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{
              duration: 0.7,
              delay: 0.15,
              ease: [0.33, 1, 0.68, 1],
            }}
            className="mt-32 flex justify-center md:mt-40"
          >
            <Link
              href="/projects"
              className="group inline-flex h-14 items-center gap-3 rounded-full border border-foreground/[0.07] px-9 text-[0.9375rem] font-medium text-foreground/50 transition-all duration-300 hover:border-foreground/[0.14] hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              View All Projects
              <ArrowRight className="size-5 opacity-35 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0.5" />
            </Link>
          </motion.div>
        </div>
      </Container>
    </section>
  )
}