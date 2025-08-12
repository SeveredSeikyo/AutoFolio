import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  console.log("Middleware running for:", pathname);

  // Only guard update-folio
  if (pathname === "/update-folio" || pathname.startsWith("/update-folio/")) {
    console.log("Protecting admin route, redirecting to login");
    return NextResponse.redirect(new URL("/admin-login", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/update-folio/:path*", "/update-folio"],
};
