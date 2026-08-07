import type { Metadata } from "next"
import { siteConfig } from "@/lib/constants"
import { getPublicProjects } from "@/lib/stores/projects-store"
import { ProjectsList } from "@/components/projects/projects-list"

export const dynamic = "force-dynamic"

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

export default async function ProjectsPage() {
  const projects = await getPublicProjects()
  return <ProjectsList projects={projects} />
}
