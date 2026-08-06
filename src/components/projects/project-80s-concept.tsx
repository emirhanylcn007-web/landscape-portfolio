"use client"

import { useRef } from "react"
import { motion, useInView } from "motion/react"
import { Container } from "@/components/ui/container"

const CONCEPT_ZONES = [
  {
    number: "01",
    title: "Northern Nostalgic Landscape",
    description:
      "This region recreates the atmosphere of the 1980s through planting design, open gathering spaces, recreational activities, bicycle routes, cultural references and views toward Lake Van. Its programming is centred on a lively carnival atmosphere and social recreation: a 1,000-seat open-air amphitheatre hosts concerts, theatre and community festivals, while a drive-in open-air cinema recalls the decade's cinema culture. An 80s museum interprets local and global events of the period through curated exhibits, and a network of nostalgic gathering spaces — cafés, terraces, lawns and shaded seating — supports everyday social activity, informal recreation and cultural interpretation across the landscape.",
  },
  {
    number: "02",
    title: "Protected Reed Wetland",
    description:
      "The Protected Reed Wetland conserves an existing wetland habitat that has been preserved and ecologically restored as part of the project. Restoration works rehabilitate an existing drainage channel affected by industrial discharge and odour: water flow is maintained, the channel is selectively covered, and landscape treatment improves environmental quality without interrupting natural drainage. The wetland supports rich biodiversity — the reed beds provide breeding and feeding habitat for numerous bird species — and visitor access is carefully controlled through minimal interventions and observation platforms, allowing seasonal birdwatching while limiting disturbance to wildlife. Interpretive signage and environmental education programming introduce visitors to wetland ecology, encouraging conservation-minded use of the landscape.",
  },
  {
    number: "03",
    title: "Southern Dark Landscape",
    description:
      "The Southern Dark Landscape is formed on a fill area approximately five metres higher than the surrounding natural terrain. Visitors move through a sequence of outdoor spaces representing different historical events of the 1980s through landscape architecture rather than conventional monuments. Planting, hardscape, topography, open space and strategic viewpoints combine to create a reflective sequence of themed landscape experiences including the Chernobyl disaster memorial landscape, the Space Shuttle Challenger memorial area, the Berlin Wall interpretation space, a 1980 Turkish coup interpretation and the El Chichón volcano interpretation. The elevated Southern Dark Landscape is connected to the Northern Nostalgic Landscape through the long boardwalk crossing the Protected Reed Wetland.",
  },
]

export function Project80sConcept() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" })

  return (
    <section className="relative w-full border-t border-foreground/[0.06] bg-background">
      <Container>
        <div ref={sectionRef} className="py-36 md:py-44 lg:py-56">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.33, 1, 0.68, 1] }}
            className="mb-20 md:mb-28"
          >
            <span className="mb-8 inline-block font-mono text-[0.6875rem] font-semibold uppercase tracking-[0.3em] text-muted-foreground/50">
              Spatial Strategy
            </span>
            <h2 className="font-serif text-[2.25rem] font-semibold leading-[1.04] tracking-[-0.025em] text-foreground md:text-[2.75rem] lg:text-[3.25rem]">
              Three-Part Landscape
            </h2>
            <p className="mt-6 max-w-xl text-[0.9375rem] leading-[1.7] text-muted-foreground/80 md:text-[1rem]">
              The park is organised as a sequence of three distinct landscape
              regions — the Northern Nostalgic Landscape, the Protected Reed
              Wetland and the Southern Dark Landscape — each with its own
              character, programme and atmosphere, connected by the continuous
              coastal promenade and boardwalk system.
            </p>
          </motion.div>

          <div className="grid gap-x-8 gap-y-14 md:grid-cols-3 md:gap-x-10 lg:gap-x-14">
            {CONCEPT_ZONES.map((zone, i) => (
              <motion.div
                key={zone.number}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.7,
                  delay: 0.1 + i * 0.12,
                  ease: [0.33, 1, 0.68, 1],
                }}
              >
                <div className="h-px w-full bg-foreground/[0.08]" />
                <span className="mt-6 inline-block font-mono text-[0.75rem] font-semibold tracking-[0.14em] text-muted-foreground/35">
                  {zone.number}
                </span>
                <h3 className="mt-4 font-serif text-[1.25rem] font-semibold leading-[1.2] tracking-[-0.01em] text-foreground md:text-[1.375rem]">
                  {zone.title}
                </h3>
                <p className="mt-5 text-[0.875rem] leading-[1.7] text-muted-foreground/75 md:text-[0.9375rem]">
                  {zone.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}