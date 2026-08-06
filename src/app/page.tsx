import { Hero } from "@/components/home/hero"
import { AboutPreview } from "@/components/home/about-preview"
import { FeaturedProjects } from "@/components/home/featured-projects"
import { Services } from "@/components/home/services"
import { Process } from "@/components/home/process"
import { ContactCTA } from "@/components/home/contact-cta"

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutPreview />
      <FeaturedProjects />
      <Services />
      <Process />
      <ContactCTA />
    </>
  )
}