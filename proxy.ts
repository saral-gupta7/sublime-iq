import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

import { auth } from "@/auth";

export async function proxy(request: NextRequest) {
  const session = await auth();
  const { pathname } = request.nextUrl;

  // Protected routes - require authentication
  const isProtectedRoute =
    pathname.startsWith("/courses") ||
    pathname.startsWith("/create") ||
    pathname.startsWith("/gallery"); // add any other protected routes

  // Auth routes - should redirect to dashboard if already logged in
  const isAuthRoute = pathname === "/login" || pathname === "/";

  // If accessing protected route without session → redirect to login
  if (isProtectedRoute && !session) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  // If accessing landing/login page WITH session → redirect to dashboard
  if (isAuthRoute && session) {
    return NextResponse.redirect(new URL("/courses", request.url));
  }

  // Allow the request to proceed
  return NextResponse.next();
}

export const config = {
  matcher: [
    "/", // Landing page
    "/login", // Login page
    "/courses/:path*", // All course routes
    "/create/:path*", // Create routes
    "/gallery/:path*", // Gallery if you have it
  ],
};
