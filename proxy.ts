import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

import { auth } from "@/auth";

export async function proxy(request: NextRequest) {
  const session = await auth();
  const { pathname } = request.nextUrl;

  const isProtectedRoute =
    pathname.startsWith("/courses") ||
    pathname.startsWith("/create") ||
    pathname.startsWith("/gallery");

  const isAuthRoute = pathname === "/login" || pathname === "/";

  if (isProtectedRoute && !session) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  if (isAuthRoute && session) {
    return NextResponse.redirect(new URL("/courses", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    // "/",
    "/login",
    "/courses/:path*",
    "/create/:path*",
    "/gallery/:path*",
  ],
};
