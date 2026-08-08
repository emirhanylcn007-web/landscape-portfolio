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
    title: `About — ${siteConfig.seoName}`,
    description:
      "Learn about Emirhan Yalçın — landscape architect and visual designer focused on landscape design, master planning, and presentation development.",
    url: `${siteConfig.url}/about`,
    siteName: siteConfig.name,
    images: [
      {
        url: `${siteConfig.url}/images/about/emirhan-yalcin-portrait.jpg`,
        alt: "Emirhan Yalçın — landscape architect and visual designer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `About — ${siteConfig.seoName}`,
    description:
      "Learn about Emirhan Yalçın — landscape architect and visual designer.",
    images: [`${siteConfig.url}/images/about/emirhan-yalcin-portrait.jpg`],
  },
}

export default function AboutPageRoute() {
  return <AboutPage />
}