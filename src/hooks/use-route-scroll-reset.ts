import { useEffect, useRef } from "react"
import { usePathname } from "next/navigation"

export function useRouteScrollReset() {
  const pathname = usePathname()
  const prevPathname = useRef<string | null>(null)

  useEffect(() => {
    if (prevPathname.current !== null && prevPathname.current !== pathname) {
      const lenis = window.__lenis || null

      if (lenis && typeof lenis.scrollTo === "function") {
        lenis.scrollTo(0, { immediate: true })
      } else {
        window.scrollTo(0, 0)
      }
    }

    prevPathname.current = pathname
  }, [pathname])
}