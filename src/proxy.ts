import { auth } from '@clerk/nextjs'
import { clerkMiddleware, createRouteMatcher} from '@clerk/nextjs/server'
import { NextResponse } from 'next/server'
import { deflate } from 'zlib'

const isPrivateRoutes = createRouteMatcher(["/dashboard(.*)"])


export default clerkMiddleware(async(auth, req) => {
    const { userId } = await auth()
    if (!userId && isPrivateRoutes(req)) {
        return NextResponse.redirect (new URL("/login", req.url))
    }
    if (userId && !isPrivateRoutes(req)) {
        return NextResponse.redirect(new URL("/dashboard", req.url))
    }
    if (!userId && req.nextUrl.pathname === "/") {
      return NextResponse.redirect(new URL("login", req.url))
    }
})

export const config = {
  matcher: [
    // Skip Next.js internals and all static files, unless found in search params
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    // Always run for API routes
    '/(api|trpc)(.*)',
    // Always run for Clerk-specific frontend API routes
    '/__clerk/(.*)',
  ],
}