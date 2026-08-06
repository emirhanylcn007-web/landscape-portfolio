import type { Metadata } from "next"
import { siteConfig } from "@/lib/constants"
import { AboutPage } from "@/components/about/about-page"

export const metadata: Metadata = {
  title: "About",
  description:
    "About Emirhan Yalçın — landscape architecture graduate, design approach, and academic work in landscape design, master planning, and visualization.",
  alternates: {
    canonical: `${siteConfig.url}/about`,
  },
  openGraph: {
    title: `About — ${siteConfig.name}`,
    description:
      "Learn about Emirhan Yalçın — landscape architect and visual designer focused on landscape design, master planning, and presentation development.",
    url: `${siteConfig.url}/about`,
    siteName: siteConfig.name,
  },
  twitter: {
    card: "summary_large_image",
    title: `About — ${siteConfig.name}`,
    description:
      "Learn about Emirhan Yalçın — landscape architect and visual designer.",
  },
}

export default function AboutPageRoute() {
  return <AboutPage />
}