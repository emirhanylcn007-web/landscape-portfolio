"use client"

import { useRef } from "react"
import { motion, useInView } from "motion/react"
import Link from "next/link"
import { Container } from "@/components/ui/container"
import {
  Trees,
  Building2,
  Layers,
  Eye,
  Leaf,
  ArrowRight,
} from "lucide-react"

const SERVICES = [
  {
    icon: Trees,
    title: "Landscape Architecture",
    description:
      "Comprehensive landscape design from conceptual vision to detailed planting plans, shaping enduring outdoor environments.",
  },
  {
    icon: Building2,
    title: "Public Space Design",
    description:
      "Public plazas, streetscapes and civic spaces that strengthen urban identity and foster vibrant community life.",
  },
  {
    icon: Layers,
    title: "Master Planning",
    description:
      "Long-range landscape frameworks for campuses, resorts, and mixed-use developments grounded in ecological strategy.",
  },
  {
    icon: Eye,
    title: "Visualization / Rendering",
    description:
      "Precision 3D rendering and immersive walkthroughs that bring unbuilt landscapes to life with clarity and beauty.",
  },
  {
    icon: Leaf,
    title: "Planting Design",
    description:
      "Ecological restoration, stormwater management and native habitat creation that give back to the land.",
  },
]

export function Services() {
  const headingRef = useRef<HTMLDivElement>(null)
  const headingInView = useInView(headingRef, { once: true, margin: "-80px" })

  const cardsRef = useRef<HTMLDivElement>(null)
  const cardsInView = useInView(cardsRef, { once: true, margin: "-60px" })

  return (
    <section
      id="services"
      className="relative w-full border-t border-foreground/[0.06] bg-background"
    >
      <Container spacing="loose">
        <div className="py-36 md:py-44 lg:py-56">

          <div ref={headingRef} className="mb-24 md:mb-32 lg:mb-40">
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              animate={headingInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.6,
                ease: [0.33, 1, 0.68, 1],
              }}
              className="mb-8 inline-block font-mono text-[0.6875rem] font-semibold uppercase tracking-[0.3em] text-muted-foreground/55"
            >
              Areas of Focus
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              animate={headingInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.7,
                delay: 0.06,
                ease: [0.33, 1, 0.68, 1],
              }}
              className="font-serif text-[2.5rem] font-semibold leading-[1.02] tracking-[-0.025em] text-foreground md:text-[3.25rem] lg:text-[3.75rem]"
            >
              Services &amp; Expertise
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={headingInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.6,
                delay: 0.12,
                ease: [0.33, 1, 0.68, 1],
              }}
              className="mt-8 max-w-xl text-[0.9375rem] leading-[1.7] text-muted-foreground/80 md:text-[1rem]"
            >
              I offer landscape architecture and design services across a range of scales and project types.
            </motion.p>
          </div>

          <motion.div
            ref={cardsRef}
            initial="hidden"
            animate={cardsInView ? "visible" : "hidden"}
            variants={{
              visible: {
                transition: {
                  staggerChildren: 0.06,
                  delayChildren: 0.08,
                },
              },
              hidden: {},
            }}
            className="grid gap-5 sm:grid-cols-2 md:gap-6 lg:grid-cols-2 lg:gap-5"
          >
            {SERVICES.map((service) => {
              const Icon = service.icon
              return (
                <motion.div
                  key={service.title}
                  variants={{
                    hidden: { opacity: 0, y: 24 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: {
                        duration: 0.6,
                        ease: [0.33, 1, 0.68, 1],
                      },
                    },
                  }}
                  className="group flex flex-col rounded-2xl bg-card p-8 ring-1 ring-foreground/[0.04] transition-all duration-300 hover:ring-foreground/[0.08] hover:shadow-[0_4px_24px_-6px_rgba(0,0,0,0.06)] md:p-9"
                >
                  <div className="mb-7 flex size-10 items-center justify-center rounded-xl bg-foreground/[0.03] transition-colors duration-300 group-hover:bg-foreground/[0.06]">
                    <Icon className="size-[1.125rem] text-foreground/45 transition-colors duration-300 group-hover:text-foreground/55" />
                  </div>

                  <h3 className="font-serif text-lg font-semibold leading-[1.25] tracking-[-0.01em] text-foreground md:text-xl">
                    {service.title}
                  </h3>

                  <p className="mt-3.5 text-[0.875rem] leading-[1.65] text-muted-foreground/75 md:text-[0.9375rem]">
                    {service.description}
                  </p>

                  <Link
                    href="/contact"
                    className="mt-auto inline-flex items-center gap-1.5 pt-7 text-[0.8125rem] font-medium text-foreground/30 transition-colors duration-300 group-hover:text-foreground/55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded"
                  >
                    Discuss This Service
                    <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </Container>
    </section>
  )
}