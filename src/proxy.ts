import { NextRequest, NextResponse } from "next/server"
import { verifyToken, SESSION_COOKIE_NAME } from "@/lib/auth-core"

const PUBLIC_ADMIN_PATHS = ["/admin/login"]

export default async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  const isAdminArea = pathname === "/admin" || pathname.startsWith("/admin/")
  const isPublicAdminPath = PUBLIC_ADMIN_PATHS.some(
    (path) => pathname === path || pathname.startsWith(`${path}/`)
  )

  if (isAdminArea && !isPublicAdminPath) {
    const token = request.cookies.get(SESSION_COOKIE_NAME)?.value
    const session = await verifyToken(token)
    if (!session) {
      const loginUrl = new URL("/admin/login", request.nextUrl)
      loginUrl.searchParams.set("next", pathname)
      return NextResponse.redirect(loginUrl)
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/admin/:path*"],
}
