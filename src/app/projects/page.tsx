import type { Metadata } from "next"
import { siteConfig } from "@/lib/constants"
import { projects } from "@/data/projects"
import { ProjectsList } from "@/components/projects/projects-list"

export const metadata: Metadata = {
  title: "Projects",
  description: `Browse the portfolio of ${siteConfig.name} — landscape architecture, urban design and waterfront projects crafted with care.`,
  alternates: {
    canonical: `${siteConfig.url}/projects`,
  },
  openGraph: {
    title: `Projects — ${siteConfig.name}`,
    description:
      "Explore the portfolio of landscape architecture work — from coastal parks to recreational camp landscapes.",
    url: `${siteConfig.url}/projects`,
  },
}

export default function ProjectsPage() {
  return <ProjectsList projects={projects} />
}