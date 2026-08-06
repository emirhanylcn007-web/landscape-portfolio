"use client"

import { useRef } from "react"
import { motion, useInView } from "motion/react"
import { Container } from "@/components/ui/container"

type ProcessStep = {
  step: string
  title: string
  description: string
}

const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01",
    title: "Discovery",
    description:
      "Understanding the client, project goals, site conditions and user needs.",
  },
  {
    step: "02",
    title: "Site Analysis",
    description:
      "Evaluating climate, topography, circulation, vegetation, views, opportunities and constraints.",
  },
  {
    step: "03",
    title: "Concept Design",
    description:
      "Developing the main design idea, spatial organization, atmosphere and visual identity.",
  },
  {
    step: "04",
    title: "Design Development",
    description:
      "Refining materials, planting, details, dimensions and technical decisions.",
  },
  {
    step: "05",
    title: "Visualization & Delivery",
    description:
      "Producing plans, diagrams, renders and presentation materials for clear project communication.",
  },
]

function ProcessStepItem({ step }: { step: ProcessStep }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: "-80px" })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0 }}
      animate={inView ? { opacity: 1 } : {}}
      transition={{ duration: 0.8, ease: [0.33, 1, 0.68, 1] }}
      className="group relative grid grid-cols-[56px_1fr] md:grid-cols-[80px_1fr] gap-8 md:gap-12 pb-16 md:pb-20"
    >
      <div className="relative flex flex-col items-center">
        <motion.span
          initial={{ opacity: 0, y: 8 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.08, ease: [0.33, 1, 0.68, 1] }}
          className="font-mono text-[1.75rem] font-bold tracking-tight text-muted-foreground/20 transition-colors duration-300 group-hover:text-primary/12 md:text-[2rem]"
        >
          {step.step}
        </motion.span>

        <div className="relative mt-4 h-full w-px">
          <div className="absolute inset-0 bg-foreground/[0.04]" />
          <motion.div
            initial={{ scaleY: 0 }}
            animate={inView ? { scaleY: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.33, 1, 0.68, 1] }}
            style={{ transformOrigin: "top" }}
            className="absolute inset-x-0 top-0 h-full w-px bg-primary/12"
          />
        </div>
      </div>

      <div className="pt-0.5">
        <motion.h3
          initial={{ opacity: 0, x: -10 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.12, ease: [0.33, 1, 0.68, 1] }}
          className="font-serif text-[1.375rem] font-semibold tracking-[-0.01em] text-foreground md:text-[1.625rem]"
        >
          {step.title}
        </motion.h3>
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.33, 1, 0.68, 1] }}
          className="mt-3 max-w-md text-[0.9375rem] leading-[1.7] text-muted-foreground/80 md:text-[1rem]"
        >
          {step.description}
        </motion.p>
      </div>
    </motion.div>
  )
}

export function Process() {
  const headingRef = useRef<HTMLDivElement>(null)
  const headingInView = useInView(headingRef, { once: true, margin: "-80px" })

  return (
    <section
      id="process"
      className="relative w-full border-t border-foreground/[0.06] bg-background"
    >
      <Container spacing="loose">
        <div className="py-36 md:py-44 lg:py-56">
          <div ref={headingRef} className="mb-24 md:mb-32 lg:mb-40">
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              animate={headingInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, ease: [0.33, 1, 0.68, 1] }}
              className="mb-8 inline-block font-mono text-[0.6875rem] font-semibold uppercase tracking-[0.3em] text-muted-foreground/55"
            >
              Process
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              animate={headingInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.8,
                delay: 0.06,
                ease: [0.33, 1, 0.68, 1],
              }}
              className="font-serif text-[2.5rem] font-semibold leading-[1.04] tracking-[-0.025em] text-foreground md:text-[3.25rem] lg:text-[3.75rem]"
            >
              A clear process
              <br />
              <span className="italic">from site to experience</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={headingInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.7,
                delay: 0.14,
                ease: [0.33, 1, 0.68, 1],
              }}
              className="mt-8 max-w-xl text-[0.9375rem] leading-[1.7] text-muted-foreground/80 md:text-[1rem]"
            >
              Every project develops through research, analysis, design and
              refinement. The process is structured to create spaces that are
              functional, sustainable and visually strong.
            </motion.p>
          </div>

          <div className="max-w-3xl">
            {PROCESS_STEPS.map((step) => (
              <ProcessStepItem key={step.step} step={step} />
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}