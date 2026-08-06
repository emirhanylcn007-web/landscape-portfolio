"use client"

import { ProjectHero } from "@/components/projects/project-hero"
import { ProjectOverview } from "@/components/projects/project-overview"
import { ProjectFacts } from "@/components/projects/project-facts"
import { ProjectHighlights } from "@/components/projects/project-highlights"
import { Project80sConcept } from "@/components/projects/project-80s-concept"
import { ProjectMasterplan } from "@/components/projects/project-masterplan"
import { Project80sMasterplan } from "@/components/projects/project-80s-masterplan"
import { ProjectGallery } from "@/components/projects/project-gallery"
import { ProjectVideo } from "@/components/projects/project-video"
import { ProjectSoftwareServices } from "@/components/projects/project-software-services"
import { ProjectPresentation } from "@/components/projects/project-presentation"
import { ProjectNext } from "@/components/projects/project-next"
import type { Project } from "@/types"

const IS_80S = (slug: string) => slug === "80s-coastal-park"

export function ProjectDetail({ project }: { project: Project }) {
  const is80s = IS_80S(project.slug)

  return (
    <>
      <ProjectHero project={project} />
      <ProjectOverview project={project} />
      <ProjectFacts project={project} />
      <ProjectHighlights project={project} />
      {is80s && <Project80sConcept />}
      {!is80s && project.masterplanImage && <ProjectMasterplan project={project} />}
      <ProjectGallery project={project} />
      {project.media && <ProjectVideo project={project} />}
      {is80s && <Project80sMasterplan project={project} />}
      <ProjectSoftwareServices project={project} />
      {!is80s && (project.presentationBoard || project.pdfFile) && (
        <ProjectPresentation project={project} />
      )}
      <ProjectNext project={project} />
    </>
  )
}