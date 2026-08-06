"use client"

import { useRef } from "react"
import { motion, useInView } from "motion/react"
import Link from "next/link"
import Image from "next/image"
import { ArrowUpRight, Mail, Phone, MapPin } from "lucide-react"
import { Container } from "@/components/ui/container"
import LogoHorizontalLight from "@/../public/brand/ey-logo-horizontal-light.svg"

const FOOTER_NAV = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
]

const PERSONAL = {
  name: "Emirhan Yalçın",
  title: "Landscape Architect",
  location: "Van / İpekyolu, Türkiye",
  phone: "+90 505 848 1329",
  email: "emirhan.ylcn007@gmail.com",
  instagram: "https://instagram.com/emirhan.ylcn07",
  linkedin: "https://linkedin.com/in/emirhan-yalçın-00120141a",
  tagline: "Landscape Design, Visualization & Presentation Development",
}

export function Footer() {
  const footerRef = useRef<HTMLElement>(null)
  const inView = useInView(footerRef, { once: true, margin: "-60px" })

  const scrollToTop = () => {
    const lenis = window.__lenis
    if (lenis && typeof lenis.scrollTo === "function") {
      lenis.scrollTo(0, { duration: 1.2 })
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" })
    }
  }

  return (
    <footer
      ref={footerRef}
      className="relative w-full border-t border-gold/10 bg-background text-foreground"
      aria-labelledby="footer-heading"
    >
      <h2 id="footer-heading" className="sr-only">Site footer</h2>
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.33, 1, 0.68, 1] }}
          className="pb-16 pt-24 md:pb-20 md:pt-32 lg:pb-28 lg:pt-40"
        >
          <div className="grid gap-12 md:grid-cols-12 md:gap-8 lg:gap-12">
            {/* Brand + intro */}
            <div className="md:col-span-5 lg:col-span-4">
              <Link
                href="/"
                className="inline-block text-2xl font-light tracking-wide text-gold transition-opacity duration-300 hover:opacity-80"
              >
                {PERSONAL.name}
              </Link>

              <p className="mt-3 text-[0.75rem] font-medium uppercase tracking-[0.2em] text-gold/60">
                {PERSONAL.title}
              </p>

              <p className="mt-5 max-w-[30ch] text-[0.8125rem] leading-relaxed text-foreground/70">
                {PERSONAL.tagline}
              </p>

              <div className="mt-8 flex justify-center md:justify-start">
                <Image
                  src={LogoHorizontalLight}
                  alt="EY Landscape Architecture"
                  className="h-[4.125rem] w-auto opacity-80"
                />
              </div>
            </div>

            {/* Navigation */}
            <div className="md:col-span-2 lg:col-span-2 lg:col-start-6">
              <span className="mb-5 block font-mono text-[0.5625rem] font-semibold uppercase tracking-[0.22em] text-gold/50">
                Navigation
              </span>
              <ul className="space-y-2.5">
                {FOOTER_NAV.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-[0.8125rem] text-foreground/60 transition-colors duration-200 hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/30 focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div className="md:col-span-5 lg:col-span-3 lg:col-start-8">
              <span className="mb-5 block font-mono text-[0.5625rem] font-semibold uppercase tracking-[0.22em] text-gold/50">
                Contact
              </span>
              <div className="space-y-3.5">
                <a
                  href={`mailto:${PERSONAL.email}`}
                  className="group flex items-center gap-2.5 text-[0.8125rem] text-foreground/60 transition-colors duration-200 hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/30 focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded"
                >
                  <Mail className="size-3.5 text-gold/60 transition-colors duration-200 group-hover:text-gold" />
                  {PERSONAL.email}
                </a>

                <a
                  href={`tel:${PERSONAL.phone.replace(/\s/g, "")}`}
                  className="group inline-flex items-center gap-2.5 text-[0.8125rem] text-foreground/60 transition-colors duration-200 hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/30 focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded"
                >
                  <Phone className="size-3.5 shrink-0 text-gold/60 transition-colors duration-200 group-hover:text-gold" />
                  {PERSONAL.phone}
                </a>

                <p className="flex items-center gap-2.5 text-[0.8125rem] text-foreground/60">
                  <MapPin className="size-3.5 shrink-0 text-gold/60" />
                  {PERSONAL.location}
                </p>

                <div className="flex items-center gap-2">
                  <a
                    href={PERSONAL.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1 text-[0.8125rem] text-foreground/60 transition-colors duration-200 hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/30 focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded"
                  >
                    Instagram
                    <ArrowUpRight className="size-3 text-gold/50 transition-all duration-300 group-hover:text-gold group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>

                  <a
                    href={PERSONAL.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1 text-[0.8125rem] text-foreground/60 transition-colors duration-200 hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/30 focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded"
                  >
                    LinkedIn
                    <ArrowUpRight className="size-3 text-gold/50 transition-all duration-300 group-hover:text-gold group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center gap-4 border-t border-gold/10 py-7 md:flex-row md:justify-between">
          <p className="font-mono text-[0.625rem] text-foreground/45">
            &copy; 2026 {PERSONAL.name}. All rights reserved.
          </p>

          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 text-[0.6875rem] text-foreground/50 transition-colors duration-300 hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/30 focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded"
            aria-label="Back to top of page"
          >
            Back to Top
            <span className="inline-block transition-transform duration-300 hover:-translate-y-0.5" aria-hidden="true">
              &uarr;
            </span>
          </button>
        </div>
      </Container>
    </footer>
  )
}