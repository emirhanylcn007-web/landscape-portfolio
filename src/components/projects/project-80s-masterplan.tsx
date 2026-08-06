"use client"

import { useRef } from "react"
import { motion, useInView } from "motion/react"
import Image from "next/image"
import { Container } from "@/components/ui/container"
import type { Project } from "@/types"

export function Project80sMasterplan({ project }: { project: Project }) {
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
            className="mb-16 md:mb-20"
          >
            <span className="mb-8 inline-block font-mono text-[0.6875rem] font-semibold uppercase tracking-[0.3em] text-muted-foreground/50">
              Master Plan
            </span>
            <h2 className="font-serif text-[2.25rem] font-semibold leading-[1.04] tracking-[-0.025em] text-foreground md:text-[2.75rem] lg:text-[3.25rem]">
              {project.masterplanTitle || "Master Plan"}
            </h2>
            {project.masterplanDescription && (
              <p className="mt-6 max-w-xl text-[0.9375rem] leading-[1.7] text-muted-foreground/80 md:text-[1rem]">
                {project.masterplanDescription}
              </p>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.33, 1, 0.68, 1] }}
          >
            <Image
              src={project.masterplanImage || "/images/80s-coastal-park/hero.png"}
              alt={project.masterplanAlt || "Master plan"}
              width={1920}
              height={1080}
              loading="lazy"
              quality={90}
              className="w-full h-auto rounded-2xl"
              sizes="100vw"
            />
          </motion.div>
        </div>
      </Container>
    </section>
  )
}