import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

// ✅ Protected routes
const isProtectedRoute = createRouteMatcher([
  "/dashboard(.*)",
  "/resume(.*)",
  "/interview(.*)",
  "/ai-cover-letter(.*)",
  "/onboarding(.*)",
]);

export default clerkMiddleware(async (auth, req) => {
  const { userId } = await auth();
  const pathname = req.nextUrl.pathname;

  // ✅ Allow Clerk auth routes (including nested)
  if (pathname.match(/^\/(sign-in|sign-up)(.*)?$/)) {
    return NextResponse.next();
  }

  // ✅ Protect private routes
  if (!userId && isProtectedRoute(req)) {
    const signInUrl = new URL("/sign-in", req.url);
    signInUrl.searchParams.set("redirect_url", req.url);
    return NextResponse.redirect(signInUrl);
  }

  return NextResponse.next();
});

export const config = {
  matcher: [
    // ✅ Match ALL routes except static files & Next.js internals
    "/((?!_next|.*\\..*|favicon.ico).*)",
    "/",
    "/(api|trpc)(.*)",
  ],
};




