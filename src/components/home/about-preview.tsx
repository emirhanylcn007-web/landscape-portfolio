"use client"

import { useRef } from "react"
import { motion, useInView } from "motion/react"
import Link from "next/link"
import Image from "next/image"
import { ArrowRight } from "lucide-react"
import { Container } from "@/components/ui/container"

export function AboutPreview() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" })

  return (
    <section
      id="about"
      className="relative w-full border-t border-foreground/[0.06] bg-background"
    >
      <div ref={sectionRef}>
        <Container spacing="loose">
          <div className="flex flex-col gap-14 py-36 md:flex-row md:gap-12 md:py-44 lg:gap-20 lg:py-56">
            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{
                duration: 0.8,
                delay: 0.08,
                ease: [0.33, 1, 0.68, 1],
              }}
              className="w-full shrink-0 md:-ml-6 md:w-[48%] lg:-ml-8"
            >
              <div className="relative overflow-hidden rounded-2xl">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src="/images/80s-coastal-park/challenger-memorial.jpg"
                    alt="Challenger Memorial — Coastal Park landscape feature with memorial stone and water"
                    fill
                    sizes="(max-width: 768px) 100vw, 48vw"
                    className="object-cover object-[80%_50%]"
                    priority
                  />
                </div>
                <div
                  className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-foreground/[0.06]"
                  aria-hidden="true"
                />
              </div>
            </motion.div>

            <div className="flex flex-col justify-center md:w-[52%]">
              <motion.span
                initial={{ opacity: 0, y: 12 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.6,
                  delay: 0.06,
                  ease: [0.33, 1, 0.68, 1],
                }}
                className="mb-8 inline-block font-mono text-[0.6875rem] font-semibold uppercase tracking-[0.3em] text-muted-foreground/55"
              >
                About Me
              </motion.span>

              <h2 className="font-serif text-[2.25rem] font-semibold leading-[1.04] tracking-[-0.025em] text-foreground md:text-[2.75rem] lg:text-[3.25rem]">
                <span className="block overflow-hidden pb-1.5">
                  <motion.span
                    initial={{ y: "102%" }}
                    animate={isInView ? { y: "0%" } : {}}
                    transition={{
                      duration: 0.7,
                      delay: 0.1,
                      ease: [0.33, 1, 0.68, 1],
                    }}
                    className="block"
                  >
                    Design rooted in
                  </motion.span>
                </span>
                <span className="block overflow-hidden pb-1.5">
                  <motion.span
                    initial={{ y: "102%" }}
                    animate={isInView ? { y: "0%" } : {}}
                    transition={{
                      duration: 0.7,
                      delay: 0.17,
                      ease: [0.33, 1, 0.68, 1],
                    }}
                    className="block italic"
                  >
                    nature, built with care.
                  </motion.span>
                </span>
              </h2>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.7,
                  delay: 0.3,
                  ease: [0.33, 1, 0.68, 1],
                }}
                className="mt-10 rounded-2xl border border-foreground/[0.05] bg-foreground/[0.02] px-7 py-7 sm:px-8 sm:py-9"
              >
                <p className="max-w-xl text-[0.9375rem] leading-[1.75] text-foreground/75 md:text-[1rem]">
                  I approach landscape design with care, aiming to combine
                  aesthetics, functionality, environmental context, and clear
                  spatial experience. My academic projects reflect my interest in
                  public spaces, coastal landscapes, thematic design, and visual
                  storytelling.
                </p>

                <div className="mt-7 h-px w-full bg-foreground/[0.06]" />

                <Link
                  href="/about"
                  className="mt-7 inline-flex items-center gap-2.5 text-[0.9375rem] font-medium text-gold transition-all duration-300 hover:gap-3 hover:text-gold/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded"
                >
                  Learn More About Me
                  <ArrowRight className="size-4" />
                </Link>
              </motion.div>
            </div>
          </div>
        </Container>
      </div>
    </section>
  )
}