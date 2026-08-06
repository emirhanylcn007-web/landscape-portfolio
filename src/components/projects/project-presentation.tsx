"use client"

import { useRef } from "react"
import { motion, useInView } from "motion/react"
import Image from "next/image"
import Link from "next/link"
import { ExternalLink } from "lucide-react"
import { Container } from "@/components/ui/container"
import type { Project } from "@/types"

export function ProjectPresentation({ project }: { project: Project }) {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" })

  return (
    <section className="relative w-full border-t border-foreground/[0.06] bg-background">
      <Container>
        <div ref={sectionRef} className="py-36 md:py-44 lg:py-56">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.33, 1, 0.68, 1] }}
            className="mb-20 md:mb-28"
          >
            <span className="mb-8 inline-block font-mono text-[0.6875rem] font-semibold uppercase tracking-[0.3em] text-muted-foreground/50">
              Deliverables
            </span>
            <h2 className="font-serif text-[2.25rem] font-semibold leading-[1.04] tracking-[-0.025em] text-foreground md:text-[2.75rem] lg:text-[3.25rem]">
              {project.presentationBoard?.title || "Presentation Board"}
            </h2>
            <p className="mt-8 max-w-2xl text-[0.9375rem] leading-[1.7] text-muted-foreground/80 md:text-[1rem]">
              The final academic presentation board brings together the project concept,
              master plan, planting design, sections, spatial details, and visualizations.
            </p>
          </motion.div>

          {project.presentationBoard && (
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.12, ease: [0.33, 1, 0.68, 1] }}
              className="overflow-hidden rounded-2xl"
            >
              <Image
                src={project.presentationBoard.src}
                alt={project.presentationBoard.title}
                width={1920}
                height={1357}
                unoptimized
                loading="eager"
                className="w-full h-auto"
              />
            </motion.div>
          )}

          {project.pdfFile && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.28, ease: [0.33, 1, 0.68, 1] }}
              className="mt-14 flex justify-center"
            >
              <Link
                href={project.pdfFile}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex h-14 items-center gap-3 rounded-full bg-primary px-10 text-[0.9375rem] font-medium text-primary-foreground shadow-md shadow-primary/[0.08] transition-all duration-300 hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/[0.12] select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                aria-label="Download presentation PDF in new tab"
              >
                View Presentation PDF
                <ExternalLink className="size-[0.875rem] transition-transform duration-400 group-hover:-translate-y-0.5" />
              </Link>
            </motion.div>
          )}
        </div>
      </Container>
    </section>
  )
}