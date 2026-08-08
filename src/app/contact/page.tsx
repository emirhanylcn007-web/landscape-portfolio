import type { Metadata } from "next"
import { siteConfig } from "@/lib/constants"
import { ContactPage } from "@/components/contact/contact-page"

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Emirhan Yalçın. Share your project vision and start a conversation about landscape design, visualization, and collaboration.",
  alternates: {
    canonical: `${siteConfig.url}/contact`,
  },
  openGraph: {
    title: `Contact — ${siteConfig.seoName}`,
    description:
      "Contact Emirhan Yalçın — landscape architect and visual designer for landscape design, master planning, and visualization.",
    url: `${siteConfig.url}/contact`,
    siteName: siteConfig.name,
    images: [
      {
        url: `${siteConfig.url}/images/kizilay-camp/hero-render.jpg`,
        alt: "EY Landscape Architecture — get in touch",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Contact — ${siteConfig.seoName}`,
    description:
      "Contact Emirhan Yalçın — landscape architect and visual designer.",
    images: [`${siteConfig.url}/images/kizilay-camp/hero-render.jpg`],
  },
}

export default function ContactPageRoute() {
  return <ContactPage />
}