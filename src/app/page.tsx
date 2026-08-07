import { getFeaturedProjects } from "@/lib/stores/projects-store"
import { Hero } from "@/components/home/hero"
import { AboutPreview } from "@/components/home/about-preview"
import { FeaturedProjects } from "@/components/home/featured-projects"
import { Services } from "@/components/home/services"
import { Process } from "@/components/home/process"
import { ContactCTA } from "@/components/home/contact-cta"

export const dynamic = "force-dynamic"

export default async function HomePage() {
  const featured = await getFeaturedProjects()

  return (
    <>
      <Hero />
      <AboutPreview />
      <FeaturedProjects projects={featured} />
      <Services />
      <Process />
      <ContactCTA />
    </>
  )
}
