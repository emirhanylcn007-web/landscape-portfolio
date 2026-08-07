"use client"

import { useState, useEffect, useRef, useCallback } from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { motion, AnimatePresence } from "motion/react"
import { useTheme } from "next-themes"
import { Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"
import { navLinks } from "@/lib/constants"
import { useDialogFocus } from "@/hooks/use-dialog-focus"
import LogoHorizontalLight from "@/../public/brand/ey-logo-horizontal-light.svg"
import LogoHorizontalDark from "@/../public/brand/ey-logo-horizontal-dark.svg"
import LogoIconTransparent from "@/../public/brand/ey-icon-transparent.svg"

function EYLogo({
  className,
  resolvedTheme,
}: {
  className?: string
  resolvedTheme?: string
}) {
  const isDark = resolvedTheme === "dark"
  const logoSrc = isDark ? LogoHorizontalDark : LogoHorizontalLight
  const iconSrc = LogoIconTransparent

  return (
    <>
      <Image
        src={logoSrc}
        alt="EY Landscape Architecture"
        priority
        className={cn("hidden h-9 w-auto md:block", className)}
      />
      <Image
        src={iconSrc}
        alt="EY"
        priority
        className={cn("h-9 w-auto md:hidden", className)}
      />
    </>
  )
}

const HOME_SECTIONS = ["projects", "about", "contact"]

export function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [activeSection, setActiveSection] = useState("")
  const [mounted, setMounted] = useState(false)
  const lastScrollY = useRef(0)
  const ticking = useRef(false)
  const menuRef = useRef<HTMLElement>(null)
  const { resolvedTheme = "light" } = useTheme()
  const pathname = usePathname()
  const isHome = pathname === "/"
  const isOverlay = isHome && !scrolled

  useDialogFocus(isOpen, menuRef, () => setIsOpen(false))

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true)
  }, [])

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden"
      return () => {
        document.body.style.overflow = ""
      }
    }
  }, [isOpen])

  // Intersection observer for homepage sections
  useEffect(() => {
    if (!isHome) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort(
            (a, b) =>
              (b.intersectionRatio || 0) - (a.intersectionRatio || 0)
          )
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id)
        }
      },
      { rootMargin: "-30% 0px -60% 0px" }
    )

    HOME_SECTIONS.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [isHome, pathname])

  const handleScroll = useCallback(() => {
    if (ticking.current) return
    ticking.current = true
    requestAnimationFrame(() => {
      const currentY = window.scrollY
      setScrolled(currentY > 40)
      if (currentY > 120 && !isOpen) {
        setHidden(currentY > lastScrollY.current)
      } else {
        setHidden(false)
      }
      lastScrollY.current = currentY
      ticking.current = false
    })
  }, [isOpen])

  useEffect(() => {
    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => {
      window.removeEventListener("scroll", handleScroll)
      ticking.current = false
    }
  }, [handleScroll])

  const isLinkActive = (href: string) => {
    if (!isHome) {
      if (href === "/projects") return pathname.startsWith("/projects")
      return pathname === href
    }
    const sectionId = href.startsWith("/#")
      ? href.slice(2)
      : href.startsWith("/")
        ? href.slice(1)
        : href
    return activeSection === sectionId
  }

  return (
    <>
      <motion.header
        initial={{ y: 0 }}
        animate={{ y: hidden ? "-100%" : "0%" }}
        transition={{ duration: 0.35, ease: [0.33, 1, 0.68, 1] }}
        className={cn(
          "fixed inset-x-0 top-0 z-50 h-18 transition-all duration-300",
          scrolled
            ? "bg-background/75 backdrop-blur-xl shadow-[0_1px_0_rgba(0,0,0,0.04),0_4px_24px_-8px_rgba(0,0,0,0.06)]"
            : "bg-transparent"
        )}
      >
        <nav className="mx-auto flex h-18 items-center justify-between px-6 md:px-12 lg:px-24 xl:px-32">
          <Link
            href="/"
            className="group flex items-center gap-3 select-none"
            aria-label="EY — Home"
          >
            {mounted ? (
              <EYLogo resolvedTheme={resolvedTheme} />
            ) : (
              <div className="h-9 w-28" />
            )}
          </Link>

          {/* Desktop nav */}
          <div className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => {
              const isActive = isLinkActive(link.href)
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  scroll={link.href.startsWith("/#") ? false : undefined}
                  className={cn(
                    "relative px-4 py-2 text-[0.8125rem] font-medium tracking-wide transition-colors duration-300 rounded-lg",
                    isOverlay
                      ? isActive
                        ? "text-white"
                        : "text-white/55 hover:text-white/85 hover:bg-white/[0.06]"
                      : isActive
                        ? "text-foreground"
                        : "text-foreground/50 hover:text-foreground/80 hover:bg-foreground/[0.03]"
                  )}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 33,
                      }}
                      className={cn(
                        "absolute bottom-0 left-1/2 h-[2px] w-5 -translate-x-1/2 rounded-full",
                        isOverlay ? "bg-white/30" : "bg-foreground/20"
                      )}
                    />
                  )}
                </Link>
              )
            })}
          </div>

          {/* CTA button */}
          <div className="hidden items-center gap-3 md:flex">
            <Link
              href="/contact"
              className={cn(
                "inline-flex h-10 items-center rounded-full px-6 text-[0.8125rem] font-medium tracking-wide transition-all duration-300 select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                isOverlay
                  ? "border border-white/15 bg-white/[0.06] text-white/85 backdrop-blur-md hover:border-white/30 hover:bg-white/[0.1] hover:text-white hover:shadow-sm"
                  : "border border-foreground/[0.1] bg-foreground/[0.02] text-foreground/75 hover:border-foreground/[0.18] hover:bg-foreground/[0.05] hover:text-foreground hover:shadow-sm"
              )}
            >
              Start a Project
            </Link>
          </div>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={cn(
              "flex size-10 items-center justify-center rounded-full transition-colors duration-300 md:hidden",
              isOpen
                ? "bg-foreground/[0.08]"
                : isOverlay
                  ? "hover:bg-white/[0.08]"
                  : "hover:bg-foreground/[0.05]"
            )}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
          >
            {isOpen ? (
              <X
                className={cn(
                  "size-5",
                  isOverlay ? "text-white" : "text-foreground"
                )}
              />
            ) : (
              <Menu
                className={cn(
                  "size-5",
                  isOverlay ? "text-white/85" : "text-foreground/80"
                )}
              />
            )}
          </button>
        </nav>
      </motion.header>

      {/* Mobile slide-out */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 z-40 bg-foreground/25 backdrop-blur-sm md:hidden"
              onClick={() => setIsOpen(false)}
              aria-hidden="true"
            />
            <motion.aside
              ref={menuRef}
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.45, ease: [0.32, 0.72, 0, 1] }}
              className="fixed bottom-0 right-0 top-0 z-40 flex w-full max-w-sm flex-col bg-background shadow-2xl md:hidden"
              role="dialog"
              aria-modal="true"
              aria-label="Navigation menu"
              tabIndex={-1}
            >
              <div className="flex h-18 items-center justify-between px-6">
                <div className="flex items-center gap-2">
                  <Image
                    src={LogoIconTransparent}
                    alt="EY"
                    className="h-9 w-auto"
                  />
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="flex size-10 items-center justify-center rounded-full hover:bg-foreground/[0.06] transition-colors"
                  aria-label="Close menu"
                >
                  <X className="size-5 text-foreground/70" />
                </button>
              </div>

              <nav
                translate="no"
                className="flex flex-1 flex-col justify-center gap-1 px-8 pb-20"
              >
                {navLinks.map((link, i) => {
                  const isActive = isLinkActive(link.href)
                  return (
                    <motion.div
                      key={link.href}
                      initial={{ opacity: 0, x: 24 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 24 }}
                      transition={{
                        delay: 0.06 + i * 0.04,
                        duration: 0.3,
                        ease: [0.25, 0.46, 0.45, 0.94],
                      }}
                    >
                      <Link
                        href={link.href}
                        scroll={link.href.startsWith("/#") ? false : undefined}
                        onClick={() => setIsOpen(false)}
                        className={cn(
                          "flex items-center gap-3 py-5 font-serif text-2xl font-medium tracking-tight transition-colors",
                          isActive
                            ? "text-foreground"
                            : "text-foreground/35 hover:text-foreground/70"
                        )}
                      >
                        <span
                          className={cn(
                            "font-mono text-[0.625rem] font-medium tracking-widest transition-colors mt-0.5",
                            isActive
                              ? "text-primary"
                              : "text-muted-foreground/50"
                          )}
                        >
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        {link.label}
                      </Link>
                    </motion.div>
                  )
                })}

                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 16 }}
                  transition={{ delay: 0.28, duration: 0.35 }}
                  className="mt-8"
                >
                  <Link
                    href="/contact"
                    onClick={() => setIsOpen(false)}
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-foreground px-8 text-sm font-medium text-background transition-colors duration-300 hover:bg-foreground/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  >
                    Start a Project
                  </Link>
                </motion.div>
              </nav>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}