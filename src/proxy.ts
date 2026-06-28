import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

const isAdminLoginRoute = createRouteMatcher([
  "/admin/login(.*)",
]);

const isProtectedAdminRoute = createRouteMatcher([
  "/admin/dashboard(.*)",
  "/admin/events(.*)",
  "/admin/blogs(.*)",
  "/admin/partners(.*)",
  "/admin/services(.*)",
  "/admin/team(.*)",
  "/admin/settings(.*)",
]);

export default clerkMiddleware(async (auth, req) => {
  if (isAdminLoginRoute(req)) {
    return NextResponse.next();
  }

  if (isProtectedAdminRoute(req)) {
    await auth.protect();
  }

  return NextResponse.next();
});

export const config = {
  matcher: [
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    "/(api|trpc)(.*)",
    "/__clerk/(.*)",
  ],
};
