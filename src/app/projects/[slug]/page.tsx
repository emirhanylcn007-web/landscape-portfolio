import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { projects, getProject } from "@/data/projects"
import { siteConfig } from "@/lib/constants"
import { ProjectDetail } from "@/components/projects/project-detail"

interface ProjectPageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params
  const project = getProject(slug)

  if (!project) return {}

  const url = `${siteConfig.url}/projects/${project.slug}`

  return {
    title: project.title,
    description: project.shortDescription,
    alternates: { canonical: url },
    openGraph: {
      title: `${project.title} — ${siteConfig.name}`,
      description: project.shortDescription,
      url,
      siteName: siteConfig.name,
      images: [
        {
          url: project.heroImage,
          width: 1200,
          height: 630,
          alt: project.heroAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} — ${siteConfig.name}`,
      description: project.shortDescription,
      images: [project.heroImage],
    },
  }
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params
  const project = getProject(slug)

  if (!project) notFound()

  return <ProjectDetail project={project} />
}