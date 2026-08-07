"use client"

import { useRef, useState, FormEvent } from "react"
import { motion, useInView } from "motion/react"
import {
  Mail,
  MapPin,
  Phone,
  Send,
  ArrowUpRight,
} from "lucide-react"
import Link from "next/link"
import { Container } from "@/components/ui/container"
import { siteConfig, emailSubject, telClean } from "@/lib/constants"
import { toast } from "sonner"

export function ContactCTA() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const inView = useInView(sectionRef, { once: true, margin: "-80px" })

  const [formState, setFormState] = useState({ name: "", email: "", message: "" })
  const [submitting, setSubmitting] = useState(false)
  const honeypotRef = useRef<HTMLInputElement>(null)

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (submitting) return
    setSubmitting(true)

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formState.name,
          email: formState.email,
          subject: "Portfolio Inquiry",
          message: formState.message,
          website: honeypotRef.current?.value ?? "",
        }),
      })

      if (!response.ok) {
        toast.error("Message could not be sent. Please try again.")
        return
      }

      toast.success("Message sent. I will get back to you soon.")
      setFormState({ name: "", email: "", message: "" })
    } catch {
      toast.error("Message could not be sent. Please try again.")
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative w-full border-t border-foreground/[0.06] bg-background"
    >
      <Container spacing="loose">
        <div className="py-36 md:py-44 lg:py-56">

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{
              duration: 0.7,
              ease: [0.33, 1, 0.68, 1],
            }}
            className="mb-24 md:mb-32 lg:mb-40"
          >
            <span className="mb-8 inline-block font-mono text-[0.6875rem] font-semibold uppercase tracking-[0.3em] text-muted-foreground/55">
              Get in Touch
            </span>
            <h2 className="font-serif text-[2.5rem] font-semibold leading-[1.02] tracking-[-0.025em] text-foreground md:text-[3.25rem] lg:text-[4rem]">
              Let&rsquo;s create something
              <br />
              <span className="italic">meaningful together.</span>
            </h2>
            <p className="mt-8 max-w-lg text-[0.9375rem] leading-[1.7] text-muted-foreground/80 md:text-[1rem]">
              I am open to landscape architecture, visualization, presentation,
              and design collaboration opportunities.
            </p>
          </motion.div>

          <div className="grid gap-20 md:grid-cols-12 md:gap-14 lg:gap-20">

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.7,
                delay: 0.12,
                ease: [0.33, 1, 0.68, 1],
              }}
              className="md:col-span-7 lg:col-span-7"
            >
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="sr-only" aria-hidden="true">
                  <label htmlFor="home-contact-website">Website</label>
                  <input
                    id="home-contact-website"
                    type="text"
                    ref={honeypotRef}
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </div>
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="name"
                      className="mb-2.5 block font-mono text-[0.625rem] font-semibold uppercase tracking-[0.18em] text-muted-foreground/60"
                    >
                      Name
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, name: e.target.value }))
                      }
                      className="w-full rounded-xl border border-foreground/[0.07] bg-foreground/[0.015] px-4 py-3.5 text-[0.9375rem] text-foreground placeholder:text-muted-foreground/35 outline-none transition-all duration-300 focus:border-foreground/[0.18] focus:bg-foreground/[0.03] focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="mb-2.5 block font-mono text-[0.625rem] font-semibold uppercase tracking-[0.18em] text-muted-foreground/60"
                    >
                      Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={formState.email}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, email: e.target.value }))
                      }
                      className="w-full rounded-xl border border-foreground/[0.07] bg-foreground/[0.015] px-4 py-3.5 text-[0.9375rem] text-foreground placeholder:text-muted-foreground/35 outline-none transition-all duration-300 focus:border-foreground/[0.15] focus:bg-foreground/[0.03] focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                      placeholder="you@example.com"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="mb-2.5 block font-mono text-[0.625rem] font-semibold uppercase tracking-[0.18em] text-muted-foreground/60"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={5}
                    value={formState.message}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, message: e.target.value }))
                    }
                    className="w-full rounded-xl border border-foreground/[0.07] bg-foreground/[0.015] px-4 py-3.5 text-[0.9375rem] text-foreground placeholder:text-muted-foreground/35 outline-none resize-none transition-all duration-300 focus:border-foreground/[0.15] focus:bg-foreground/[0.03] focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    placeholder="Tell me about your project..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex h-13 items-center gap-2.5 rounded-full bg-primary px-8 text-[0.9375rem] font-medium text-primary-foreground shadow-md shadow-primary/[0.08] transition-all duration-300 hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/[0.12] disabled:opacity-50 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  {submitting ? "Sending..." : "Send Email"}
                  <Send className="size-[0.875rem]" />
                </button>
              </form>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.7,
                delay: 0.2,
                ease: [0.33, 1, 0.68, 1],
              }}
              className="md:col-span-5 lg:col-span-5"
            >
              <div className="space-y-6">
                <a
                  href={`mailto:${siteConfig.email}?subject=${emailSubject}`}
                  className="flex items-start gap-3.5 group"
                >
                  <Mail className="mt-0.5 size-4 shrink-0 text-muted-foreground/40 transition-colors duration-300 group-hover:text-foreground/60" />
                  <div>
                    <span className="block text-[0.9375rem] text-foreground/70 transition-colors duration-300 group-hover:text-foreground/90">
                      {siteConfig.email}
                    </span>
                    <span className="mt-0.5 block font-mono text-[0.5625rem] font-medium uppercase tracking-[0.16em] text-muted-foreground/45">
                      Email
                    </span>
                  </div>
                </a>

                <a
                  href={`tel:${telClean}`}
                  className="flex items-start gap-3.5 group"
                >
                  <Phone className="mt-0.5 size-4 shrink-0 text-muted-foreground/40 transition-colors duration-300 group-hover:text-foreground/55" />
                  <div>
                    <span className="block text-[0.9375rem] text-foreground/70 transition-colors duration-300 group-hover:text-foreground/90">
                      {siteConfig.phone}
                    </span>
                    <span className="mt-0.5 block font-mono text-[0.5625rem] font-medium uppercase tracking-[0.16em] text-muted-foreground/45">
                      Phone
                    </span>
                  </div>
                </a>

                <div className="flex items-start gap-3.5">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-muted-foreground/35" />
                  <div>
                    <span className="block text-[0.9375rem] text-foreground/70">
                      {siteConfig.address}
                    </span>
                    <span className="mt-0.5 block font-mono text-[0.5625rem] font-medium uppercase tracking-[0.16em] text-muted-foreground/45">
                      Location
                    </span>
                  </div>
                </div>

                <div className="h-px bg-foreground/[0.06] my-7" />

                <div className="flex items-center gap-5">
                  <a
                    href={siteConfig.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[0.9375rem] text-foreground/50 transition-colors duration-300 hover:text-foreground/75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded"
                  >
                    Instagram
                    <ArrowUpRight className="size-3 opacity-40" />
                  </a>
                  <span className="h-3 w-px bg-foreground/[0.1]" aria-hidden="true" />
                  <a
                    href={siteConfig.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[0.9375rem] text-foreground/50 transition-colors duration-300 hover:text-foreground/75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded"
                  >
                    LinkedIn
                    <ArrowUpRight className="size-3 opacity-40" />
                  </a>
                </div>

                <div className="pt-2">
                  <Link
                    href="/contact"
                    className="inline-flex h-12 items-center gap-2.5 rounded-full border border-foreground/[0.08] px-6 text-[0.875rem] font-medium text-foreground/55 transition-all duration-300 hover:border-foreground/[0.15] hover:text-foreground/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  >
                    View Contact Details
                    <ArrowUpRight className="size-3.5 opacity-40" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </Container>
    </section>
  )
}