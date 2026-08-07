"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { motion, AnimatePresence } from "motion/react"
import Image from "next/image"
import { X, ChevronLeft, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { useDialogFocus } from "@/hooks/use-dialog-focus"
import type { GalleryItem } from "@/types"

interface GalleryModalProps {
  isOpen: boolean
  onClose: () => void
  items: GalleryItem[]
  initialIndex: number
}

export function GalleryModal({
  isOpen,
  onClose,
  items,
  initialIndex,
}: GalleryModalProps) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex)
  const containerRef = useRef<HTMLDivElement>(null)

  useDialogFocus(isOpen, containerRef, onClose)

  const goTo = useCallback(
    (offset: number) => {
      setCurrentIndex((prev) => (prev + offset + items.length) % items.length)
    },
    [items.length]
  )

  const goNext = useCallback(() => goTo(1), [goTo])
  const goPrev = useCallback(() => goTo(-1), [goTo])

  useEffect(() => {
    if (!isOpen) return

    document.body.style.overflow = "hidden"

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        goPrev()
      } else if (e.key === "ArrowRight") {
        goNext()
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => {
      window.removeEventListener("keydown", handleKeyDown)
      document.body.style.overflow = ""
    }
  }, [isOpen, goNext, goPrev])

  const currentItem = items[currentIndex]

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="gallery-modal-bg"
          ref={containerRef}
          translate="no"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.33, 1, 0.68, 1] }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-foreground/95 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === containerRef.current) onClose()
          }}
          role="dialog"
          aria-modal="true"
          tabIndex={-1}
          aria-label={`Image ${currentIndex + 1} of ${items.length}`}
        >
          <button
            onClick={onClose}
            className="absolute right-4 top-4 z-10 flex size-10 items-center justify-center rounded-full bg-white/[0.06] text-white/60 transition-colors hover:bg-white/[0.12] hover:text-white/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30"
            aria-label="Close gallery"
          >
            <X className="size-5" />
          </button>

          <button
            onClick={goPrev}
            className="absolute left-2 top-1/2 z-10 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/[0.06] text-white/60 backdrop-blur-sm transition-colors hover:bg-white/[0.12] hover:text-white/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30 sm:left-4 md:left-8 sm:size-12"
            aria-label="Previous image"
          >
            <ChevronLeft className="size-5 sm:size-6" />
          </button>

          <button
            onClick={goNext}
            className="absolute right-4 top-1/2 z-10 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/[0.06] text-white/60 backdrop-blur-sm transition-colors hover:bg-white/[0.12] hover:text-white/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30 sm:right-4 md:right-8 sm:size-12"
            aria-label="Next image"
          >
            <ChevronRight className="size-5 sm:size-6" />
          </button>

          <div className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2">
            <span className="inline-flex items-center rounded-full bg-white/[0.08] px-4 py-2 font-mono text-[0.6875rem] font-medium tracking-wide text-white/60 backdrop-blur-sm">
              {currentIndex + 1}
              <span className="mx-1.5 text-white/25">/</span>
              {items.length}
            </span>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              transition={{ duration: 0.3, ease: [0.33, 1, 0.68, 1] }}
              className="relative flex h-full w-full items-center justify-center px-4 py-24 md:px-20"
            >
              <div
                className={cn(
                  "relative max-h-full w-full max-w-6xl",
                  currentItem.layout === "portrait"
                    ? "aspect-[3/4] max-h-[85vh] w-auto max-w-[80vw]"
                    : "aspect-[4/3]"
                )}
              >
                <Image
                  src={currentItem.src}
                  alt={currentItem.alt}
                  fill
                  priority
                  className="object-contain"
                  sizes="(max-width: 768px) 96vw, 80vw"
                />
              </div>
            </motion.div>
          </AnimatePresence>

          {currentItem.title && (
            <div className="pointer-events-none absolute left-4 bottom-4 right-4 z-[5] sm:left-6 sm:bottom-6 md:left-8 md:right-8 md:bottom-8">
              <div className="mx-auto flex max-w-6xl flex-col gap-1">
                <p className="font-serif text-base font-medium text-white/90 sm:text-lg md:text-xl">
                  {currentItem.title}
                </p>
                {currentItem.description && (
                  <p className="max-w-xl text-[0.75rem] leading-relaxed text-white/45 sm:text-[0.8125rem]">
                    {currentItem.description}
                  </p>
                )}
              </div>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  )
}