import type { Metadata } from "next"
import { siteConfig } from "@/lib/constants"
import { getPublicProjects } from "@/lib/stores/projects-store"
import { ProjectsList } from "@/components/projects/projects-list"

export const dynamic = "force-dynamic"

export const metadata: Metadata = {
  title: "Projects",
  description: `Browse the portfolio of ${siteConfig.seoName} — landscape architecture, urban design and waterfront projects crafted with care.`,
  alternates: {
    canonical: `${siteConfig.url}/projects`,
  },
  openGraph: {
    title: `Projects — ${siteConfig.seoName}`,
    description:
      "Explore the portfolio of landscape architecture work — from coastal parks to recreational camp landscapes.",
    url: `${siteConfig.url}/projects`,
    images: [
      {
        url: `${siteConfig.url}/images/80s-coastal-park/hero.png`,
        alt: "80s Coastal Park landscape architecture project overview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Projects — ${siteConfig.seoName}`,
    description:
      "Explore the portfolio of landscape architecture work — from coastal parks to recreational camp landscapes.",
    images: [`${siteConfig.url}/images/80s-coastal-park/hero.png`],
  },
}

export default async function ProjectsPage() {
  const projects = await getPublicProjects()
  return <ProjectsList projects={projects} />
}
