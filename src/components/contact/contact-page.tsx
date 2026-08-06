"use client"

import { motion } from "motion/react"
import { Mail, MapPin, Phone, ArrowUpRight } from "lucide-react"
import { Container } from "@/components/ui/container"
import { ContactForm } from "@/components/contact/contact-form"
import { contact } from "@/data/contact"

export function ContactPage() {
  return (
    <section className="relative w-full bg-background" aria-labelledby="contact-heading">
      <Container>
        <div className="grid gap-16 py-28 md:grid-cols-12 md:gap-12 md:py-36 lg:gap-16 lg:py-44">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.33, 1, 0.68, 1] }}
            className="md:col-span-5 lg:col-span-4"
          >
            <span className="mb-6 inline-block font-mono text-[0.625rem] font-semibold uppercase tracking-[0.28em] text-muted-foreground/60">
              Contact
            </span>
            <h1
              id="contact-heading"
              className="font-serif text-[2.25rem] font-semibold leading-[1.08] tracking-[-0.02em] text-foreground sm:text-[3rem] md:text-[3.5rem]"
            >
              Let&rsquo;s Work Together
            </h1>
            <p className="mt-6 max-w-[360px] text-[0.875rem] leading-relaxed text-muted-foreground sm:text-base">
              For landscape design, visualization, presentation, and project
              collaboration inquiries, you can contact me using the form or the
              information below.
            </p>

            <div className="mt-10 space-y-5">
              {contact.email && (
                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 size-[1.125rem] shrink-0 text-muted-foreground/40" />
                  <div>
                    <a
                      href={`mailto:${contact.email}`}
                      className="block text-sm text-foreground/70 transition-colors duration-300 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded"
                    >
                      {contact.email}
                    </a>
                    <span className="mt-0.5 block font-mono text-[0.5625rem] font-medium uppercase tracking-[0.14em] text-muted-foreground/50">
                      Email
                    </span>
                  </div>
                </div>
              )}

              {contact.phone && (
                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 size-[1.125rem] shrink-0 text-muted-foreground/40" />
                  <div>
                    <a
                      href={`tel:${contact.phone.replace(/\s/g, "")}`}
                      className="block text-sm text-foreground/70 transition-colors duration-300 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded"
                    >
                      {contact.phone}
                    </a>
                    <span className="mt-0.5 block font-mono text-[0.5625rem] font-medium uppercase tracking-[0.14em] text-muted-foreground/50">
                      Phone
                    </span>
                  </div>
                </div>
              )}

              {contact.location && (
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 size-[1.125rem] shrink-0 text-muted-foreground/40" />
                  <div>
                    <span className="block text-sm text-foreground/70">
                      {contact.location}
                    </span>
                    <span className="mt-0.5 block font-mono text-[0.5625rem] font-medium uppercase tracking-[0.14em] text-muted-foreground/50">
                      Location
                    </span>
                  </div>
                </div>
              )}
            </div>

            {contact.availability && (
              <p className="mt-8 max-w-xs rounded-xl border border-foreground/[0.06] bg-foreground/[0.02] p-4 text-[0.8125rem] leading-relaxed text-muted-foreground">
                {contact.availability}
              </p>
            )}

            <div className="mt-8 h-px bg-foreground/[0.06]" />

            <div className="mt-6 flex items-center gap-5">
              {contact.instagram && (
                <a
                  href={contact.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm text-foreground/55 transition-colors duration-300 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded"
                >
                  Instagram
                  <ArrowUpRight className="size-3 opacity-50" />
                </a>
              )}
              {contact.linkedin && (
                <>
                  <span className="h-3 w-px bg-foreground/[0.12]" aria-hidden="true" />
                  <a
                    href={contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm text-foreground/55 transition-colors duration-300 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded"
                  >
                    LinkedIn
                    <ArrowUpRight className="size-3 opacity-50" />
                  </a>
                </>
              )}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12, ease: [0.33, 1, 0.68, 1] }}
            className="md:col-span-7 lg:col-span-7 lg:col-start-6"
          >
            <ContactForm />
          </motion.div>
        </div>
      </Container>
    </section>
  )
}