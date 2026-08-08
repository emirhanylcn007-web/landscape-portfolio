import type { Metadata } from "next"
import { Inter, Playfair_Display, JetBrains_Mono } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/layout/theme-provider"
import { SiteShell } from "@/components/layout/site-shell"
import { RouteScrollReset } from "@/components/layout/route-scroll-reset"
import { siteConfig } from "@/lib/constants"
import { contact } from "@/data/contact"

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
})

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
})

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
})

export const metadata: Metadata = {
  icons: {
    icon: "/brand/favicon.svg",
    apple: "/brand/app-icon.svg",
  },
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.seoName} — Landscape Architect | Portfolio`,
    template: `%s | ${siteConfig.seoName} — Landscape Architect`,
  },
  description: siteConfig.description,
  keywords: [
    "landscape architecture",
    "landscape design",
    "garden design",
    "urban planning",
    "Turkey",
  ],
  alternates: {
    canonical: siteConfig.url,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.seoName} — Landscape Architect | Portfolio`,
    description: siteConfig.description,
    images: [
      {
        url: `${siteConfig.url}/images/kizilay-camp/hero-render.jpg`,
        alt: "EY Landscape Architecture portfolio overview render",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.seoName} — Landscape Architect | Portfolio`,
    description: siteConfig.description,
    images: [`${siteConfig.url}/images/kizilay-camp/hero-render.jpg`],
  },
  robots: {
    index: true,
    follow: true,
  },
  appleWebApp: {
    title: siteConfig.name,
    statusBarStyle: "default",
  },
}

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Emirhan Yalçın",
  jobTitle: "Landscape Architect",
  description: siteConfig.description,
  url: siteConfig.url,
  image: `${siteConfig.url}/images/about/emirhan-yalcin-portrait.jpg`,
  sameAs: [
    siteConfig.social.instagram,
    siteConfig.social.linkedin,
    siteConfig.social.pinterest,
  ],
  email: siteConfig.email,
  telephone: siteConfig.phone,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Van",
    addressCountry: "TR",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: contact.education[0]?.school ?? "Van Yüzüncü Yıl University",
  },
  knowsAbout: contact.capabilities,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning
      className={`${inter.variable} ${playfair.variable} ${jetbrainsMono.variable} antialiased`}
    >
      <body className="flex min-h-screen flex-col bg-background font-sans text-foreground">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personSchema),
          }}
        />
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <RouteScrollReset />
          <SiteShell>{children}</SiteShell>
        </ThemeProvider>
      </body>
    </html>
  )
}