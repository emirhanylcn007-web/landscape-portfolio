"use client"

import { useRef } from "react"
import { motion, useInView } from "motion/react"
import Link from "next/link"
import Image from "next/image"
import { GraduationCap, ArrowRight } from "lucide-react"
import { Container } from "@/components/ui/container"
import { contact } from "@/data/contact"

function AnimatedSection({ children, delay = 0, className }: {
  children: React.ReactNode
  delay?: number
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-80px" })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 16 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: [0.33, 1, 0.68, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

function SectionHeading({ overline, title, subtitle }: {
  overline: string
  title: string
  subtitle?: string
}) {
  return (
    <>
      <span className="mb-8 inline-block font-mono text-[0.6875rem] font-semibold uppercase tracking-[0.3em] text-muted-foreground/50">
        {overline}
      </span>
      <h2 className="font-serif text-[2.25rem] font-semibold leading-[1.06] tracking-[-0.025em] text-foreground md:text-[2.75rem]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-6 max-w-xl text-[0.9375rem] leading-[1.7] text-muted-foreground/80 md:text-[1rem]">
          {subtitle}
        </p>
      )}
    </>
  )
}

export function AboutPage() {
  return (
    <>
      <section className="relative w-full bg-background" aria-labelledby="about-heading">
        <Container>
          <div className="grid gap-12 pb-16 pt-36 md:grid-cols-12 md:gap-14 md:pb-20 md:pt-44 lg:gap-20 lg:pb-28 lg:pt-52">

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, ease: [0.33, 1, 0.68, 1] }}
              className="md:col-span-5 lg:col-span-5"
            >
              <div className="relative overflow-hidden rounded-2xl">
                <div className="relative aspect-[3/4] w-full bg-foreground/[0.02]">
                  <Image
                    src="/images/about/emirhan-yalcin-portrait.jpg"
                    alt="Emirhan Yalçın — Landscape Architect & Visual Designer"
                    fill
                    priority
                    className="object-cover object-[center_15%]"
                    sizes="(max-width: 768px) 100vw, 40vw"
                  />
                </div>
                <div
                  className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-foreground/[0.06]"
                  aria-hidden="true"
                />
              </div>
            </motion.div>

            <div className="md:col-span-7 lg:col-span-7">
              <motion.span
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: [0.33, 1, 0.68, 1] }}
                className="mb-6 inline-block font-mono text-[0.6875rem] font-semibold uppercase tracking-[0.32em] text-muted-foreground/55"
              >
                Landscape Architect &amp; Visual Designer
              </motion.span>

              <div className="overflow-hidden pb-2">
                <motion.h1
                  id="about-heading"
                  initial={{ y: "105%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 0.9, delay: 0.08, ease: [0.33, 1, 0.68, 1] }}
                  className="font-serif text-[2.75rem] font-semibold leading-[1.0] tracking-[-0.025em] whitespace-nowrap text-foreground sm:text-[3.25rem] md:text-[3.75rem]"
                >
                  Emirhan Yal&ccedil;&inodot;n
                </motion.h1>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.28, ease: [0.33, 1, 0.68, 1] }}
              >
                <div className="mt-8 h-px w-16 bg-foreground/[0.08]" />

                <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-3">
                  <div>
                    <span className="font-mono text-[0.625rem] font-medium uppercase tracking-[0.16em] text-muted-foreground/50">Age</span>
                    <p className="mt-1 text-[0.9375rem] text-foreground/75">24</p>
                  </div>
                  <div>
                    <span className="font-mono text-[0.625rem] font-medium uppercase tracking-[0.16em] text-muted-foreground/50">Date of Birth</span>
                    <p className="mt-1 text-[0.9375rem] text-foreground/75">1 July 2002</p>
                  </div>
                  <div>
                    <span className="font-mono text-[0.625rem] font-medium uppercase tracking-[0.16em] text-muted-foreground/50">Location</span>
                    <p className="mt-1 text-[0.9375rem] text-foreground/75">Van, T&uuml;rkiye</p>
                  </div>
                  <div className="col-span-2 sm:col-span-3">
                    <span className="font-mono text-[0.625rem] font-medium uppercase tracking-[0.16em] text-muted-foreground/50">Education</span>
                    <p className="mt-1 text-[0.9375rem] text-foreground/75">
                      Van Yüzüncü Yıl University
                    </p>
                    <p className="text-[0.8125rem] text-muted-foreground/55">
                      Faculty of Architecture and Design — Department of Landscape Architecture
                    </p>
                  </div>
                  <div>
                    <span className="font-mono text-[0.625rem] font-medium uppercase tracking-[0.16em] text-muted-foreground/50">Graduation</span>
                    <p className="mt-1 text-[0.9375rem] text-foreground/75">2026</p>
                  </div>
                  <div className="col-span-2">
                    <span className="font-mono text-[0.625rem] font-medium uppercase tracking-[0.16em] text-muted-foreground/50">Languages</span>
                    <p className="mt-1 text-[0.9375rem] text-foreground/75">Turkish — Native &middot; English — B1</p>
                  </div>
                </div>

                <div className="mt-10 h-px w-full bg-foreground/[0.06]" />
                <p className="mt-8 max-w-[540px] text-[0.9375rem] leading-[1.75] text-muted-foreground/80 md:text-[1rem]">
                  I aim to combine aesthetics and functionality in landscape
                  architecture by designing outdoor environments that are
                  meaningful, visually compelling, and responsive to user needs.
                </p>
              </motion.div>
            </div>
          </div>
        </Container>
      </section>

      {/* Design Philosophy */}
      <section className="relative w-full border-t border-foreground/[0.06] bg-background" aria-labelledby="philosophy-heading">
        <Container>
          <div className="py-36 md:py-44 lg:py-56">
            <div className="mx-auto max-w-[680px]">
              <AnimatedSection delay={0}>
                <span className="mb-8 inline-block font-mono text-[0.6875rem] font-semibold uppercase tracking-[0.3em] text-muted-foreground/50">
                  Philosophy
                </span>
                <h2 id="philosophy-heading" className="font-serif text-[2.25rem] font-semibold leading-[1.06] tracking-[-0.025em] text-foreground md:text-[2.75rem]">
                  Design Approach
                </h2>
              </AnimatedSection>

              <AnimatedSection delay={0.1}>
                <div className="mt-10 space-y-6 text-[0.9375rem] leading-[1.8] text-foreground/75 md:text-[1.0625rem] md:leading-[1.8]">
                  <p>
                    Every landscape exists within a larger story — of climate,
                    topography, culture, and human use. My approach begins with
                    understanding the full context of a site before any line is
                    drawn. Design decisions emerge from the dialogue between what
                    the land offers and what the people using it need.
                  </p>
                  <p>
                    I value spatial clarity over decorative excess. The most
                    memorable outdoor spaces are those that feel effortless —
                    where circulation is natural, materials are honest, planting
                    is appropriate, and the boundary between architecture and
                    landscape dissolves. This requires a disciplined balance of
                    creative exploration and practical understanding.
                  </p>
                  <p>
                    Visual storytelling is central to my practice. Every project
                    communicates through its atmosphere, material palette, and
                    spatial sequencing. Whether through a master plan diagram, a
                    detailed 3D render, or a final presentation document, the
                    goal is always to convey the experience of being in the space
                    before it is built.
                  </p>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </Container>
      </section>

      {/* Education */}
      <section className="relative w-full border-t border-foreground/[0.06] bg-background" aria-labelledby="education-heading">
        <Container>
          <div className="py-36 md:py-44 lg:py-56">
            <div className="mx-auto max-w-[680px]">
              <AnimatedSection delay={0}>
                <SectionHeading overline="Background" title="Education" />
              </AnimatedSection>

              {contact.education.map((edu, i) => (
                <AnimatedSection key={edu.degree} delay={0.08 + i * 0.06}>
                  <div className="mt-10">
                    <div className="h-px w-full bg-foreground/[0.06]" />
                    <div className="flex items-start gap-5 pt-8">
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-foreground/[0.03]">
                        <GraduationCap className="size-[1.125rem] text-muted-foreground/40" />
                      </span>
                      <div>
                        <h3 className="font-serif text-xl font-semibold leading-[1.2] tracking-[-0.01em] text-foreground">
                          {edu.degree}
                        </h3>
                        <p className="mt-1.5 text-[0.9375rem] text-foreground/70">
                          {edu.school}
                        </p>
                        <p className="mt-0.5 text-[0.9375rem] text-muted-foreground/60">
                          {edu.faculty} &mdash; {edu.department}
                        </p>
                        <p className="mt-2 font-mono text-[0.6875rem] font-medium uppercase tracking-[0.16em] text-muted-foreground/45">
                          Graduated 2026
                        </p>
                      </div>
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Software */}
      <section className="relative w-full border-t border-foreground/[0.06] bg-background" aria-labelledby="software-heading">
        <Container>
          <div className="py-36 md:py-44 lg:py-56">
            <div className="mx-auto max-w-[680px]">
              <AnimatedSection delay={0}>
                <h2 id="software-heading" className="sr-only">Software</h2>
                <span className="mb-8 inline-block font-mono text-[0.6875rem] font-semibold uppercase tracking-[0.3em] text-muted-foreground/50">
                  Tools
                </span>
                <h2 className="font-serif text-[2.25rem] font-semibold leading-[1.06] tracking-[-0.025em] text-foreground md:text-[2.75rem]">
                  Software
                </h2>
              </AnimatedSection>

              <div className="mt-10 flex flex-wrap gap-2.5">
                {contact.skills.map((tool, i) => (
                  <AnimatedSection key={tool} delay={0.06 + i * 0.04}>
                    <span className="inline-flex items-center rounded-full border border-foreground/[0.06] bg-foreground/[0.015] px-4 py-2 text-[0.8125rem] font-medium text-foreground/60">
                      {tool}
                    </span>
                  </AnimatedSection>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Capabilities */}
      <section className="relative w-full border-t border-foreground/[0.06] bg-background" aria-labelledby="capabilities-heading">
        <Container>
          <div className="py-36 md:py-44 lg:py-56">
            <div className="mx-auto max-w-[680px]">
              <AnimatedSection delay={0}>
                <span className="mb-8 inline-block font-mono text-[0.6875rem] font-semibold uppercase tracking-[0.3em] text-muted-foreground/50">
                  Expertise
                </span>
                <h2 id="capabilities-heading" className="font-serif text-[2.25rem] font-semibold leading-[1.06] tracking-[-0.025em] text-foreground md:text-[2.75rem]">
                  Capabilities
                </h2>
              </AnimatedSection>

              <div className="mt-10 flex flex-wrap gap-2.5">
                {contact.capabilities.map((cap, i) => (
                  <AnimatedSection key={cap} delay={0.06 + i * 0.04}>
                    <span className="inline-flex items-center rounded-full border border-foreground/[0.06] bg-foreground/[0.015] px-4 py-2 text-[0.8125rem] font-medium text-foreground/60">
                      {cap}
                    </span>
                  </AnimatedSection>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Workflow */}
      <section className="relative w-full border-t border-foreground/[0.06] bg-background" aria-labelledby="workflow-heading">
        <Container>
          <div className="py-36 md:py-44 lg:py-56">
            <div className="mx-auto max-w-[680px]">
              <AnimatedSection delay={0}>
                <span className="mb-8 inline-block font-mono text-[0.6875rem] font-semibold uppercase tracking-[0.3em] text-muted-foreground/50">
                  Process
                </span>
                <h2 id="workflow-heading" className="font-serif text-[2.25rem] font-semibold leading-[1.06] tracking-[-0.025em] text-foreground md:text-[2.75rem]">
                  Workflow
                </h2>
              </AnimatedSection>

              <div className="mt-10 space-y-0">
                {contact.workflow.map((step, i) => (
                  <AnimatedSection key={step} delay={0.06 + i * 0.05}>
                    <div className="flex items-start gap-6 py-5 border-t border-foreground/[0.05]">
                      <span className="mt-0.5 shrink-0 font-mono text-[0.75rem] font-semibold tracking-[0.12em] text-muted-foreground/30">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="text-[0.9375rem] leading-[1.65] text-foreground/75 md:text-[1rem]">
                        {step}
                      </span>
                    </div>
                  </AnimatedSection>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="relative w-full border-t border-foreground/[0.06] bg-background">
        <Container>
          <div className="py-36 md:py-44 lg:py-56">
            <div className="mx-auto max-w-2xl text-center">
              <AnimatedSection delay={0}>
                <h2 className="font-serif text-[2.25rem] font-semibold leading-[1.06] tracking-[-0.025em] text-foreground md:text-[2.75rem] lg:text-[3.25rem]">
                  Let&rsquo;s create meaningful outdoor spaces.
                </h2>
                <div className="mt-10 flex items-center justify-center">
                  <Link
                    href="/contact"
                    className="inline-flex h-14 items-center gap-3 rounded-full bg-primary px-10 text-[0.9375rem] font-medium text-primary-foreground shadow-md shadow-primary/[0.08] transition-all duration-300 hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/[0.12] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  >
                    Start a Project
                    <ArrowRight className="size-4" />
                  </Link>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </Container>
      </section>
    </>
  )
}