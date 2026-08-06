"use client"

import { useRef, useState } from "react"
import { motion, useInView } from "motion/react"
import Image from "next/image"
import { Container } from "@/components/ui/container"
import { GalleryModal } from "@/components/projects/gallery-modal"
import type { Project, GalleryItem } from "@/types"

function GalleryImage({
  item,
  index,
  isInView,
  onClick,
}: {
  item: GalleryItem
  index: number
  isInView: boolean
  onClick: () => void
}) {
  return (
    <motion.button
      initial={{ opacity: 0, y: 24 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.7,
        delay: 0.06 + index * 0.08,
        ease: [0.33, 1, 0.68, 1],
      }}
      onClick={onClick}
      className="group w-full cursor-pointer text-left"
      aria-label={`Open gallery image ${index + 1}: ${item.title}`}
    >
      <div className="relative overflow-hidden rounded-2xl">
        <Image
          src={item.src}
          alt={item.alt}
          width={1600}
          height={900}
          loading="lazy"
          sizes="(max-width: 768px) 100vw, 90vw"
          className="w-full h-auto transition-transform duration-800 ease-[cubic-bezier(0.33,1,0.68,1)] group-hover:scale-[1.02]"
        />
        <div
          className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-foreground/[0.05]"
          aria-hidden="true"
        />
      </div>

      <div className="mt-7 sm:mt-8">
        <h3 className="font-serif text-[1.375rem] font-semibold leading-[1.15] tracking-[-0.01em] text-foreground/90 transition-colors duration-300 group-hover:text-foreground md:text-[1.625rem]">
          {item.title}
        </h3>
        {item.description && (
          <p className="mt-3 max-w-2xl text-[0.9375rem] leading-[1.7] text-muted-foreground/75">
            {item.description}
          </p>
        )}
      </div>
    </motion.button>
  )
}

export function ProjectGallery({ project }: { project: Project }) {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" })
  const [modalOpen, setModalOpen] = useState(false)
  const [modalIndex, setModalIndex] = useState(0)

  return (
    <>
      <section className="relative w-full border-t border-foreground/[0.06] bg-background">
        <Container>
          <div ref={sectionRef} className="py-36 md:py-44 lg:py-56">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, ease: [0.33, 1, 0.68, 1] }}
              className="mb-24 md:mb-32"
            >
              <span className="mb-8 inline-block font-mono text-[0.6875rem] font-semibold uppercase tracking-[0.3em] text-muted-foreground/50">
                Gallery
              </span>
              <h2 className="font-serif text-[2.25rem] font-semibold leading-[1.04] tracking-[-0.025em] text-foreground md:text-[2.75rem] lg:text-[3.25rem]">
                Project Images
              </h2>
            </motion.div>

            <div className="flex flex-col gap-28 md:gap-32 lg:gap-40">
              {project.gallery.map((item, i) => (
                <GalleryImage
                  key={`${item.layout}-${item.src}-${i}`}
                  item={item}
                  index={i}
                  isInView={isInView}
                  onClick={() => {
                    setModalIndex(i)
                    setModalOpen(true)
                  }}
                />
              ))}
            </div>
          </div>
        </Container>
      </section>

      <GalleryModal
        key={modalOpen ? `gallery-${modalIndex}` : "gallery-closed"}
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        items={project.gallery}
        initialIndex={modalIndex}
      />
    </>
  )
}