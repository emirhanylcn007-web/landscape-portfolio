import type { NavLink } from "@/types"

export const siteConfig: {
  name: string
  seoName: string
  tagline: string
  description: string
  url: string
  email: string
  phone: string
  address: string
  social: {
    instagram: string
    linkedin: string
    pinterest: string
  }
} = {
  name: "EY",
  seoName: "Emirhan Yalçın",
  tagline: "Landscape Architecture",
  description:
    "Landscape architecture portfolio by Emirhan Yalçın — academic projects in landscape design, master planning, 3D visualization, and presentation development.",
  url: "https://www.emirhanylcn.com",
  email: "emirhan.ylcn007@gmail.com",
  phone: "+90 505 848 13 29",
  address: "Van, İpekyolu, Türkiye",
  social: {
    instagram: "https://www.instagram.com/emirhan.ylcn07",
    linkedin: "https://www.linkedin.com/in/emirhan-yalçın-00120141a",
    pinterest: "https://pinterest.com/eylandscape",
  },
}

export const emailSubject = encodeURIComponent("Portfolio Inquiry")
export const telClean = "+905058481329"

export const navLinks: NavLink[] = [
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
]