import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const auth_token = request.cookies.get("auth_token")?.value;
  const pathname = request.nextUrl.pathname;

  // Protect /admin routes
  if (pathname.startsWith("/admin")) {
    if (auth_token !== "admin") {
      return NextResponse.redirect(new URL("/login", request.url));
    }
    return NextResponse.next();
  }

  // Protect /branchX routes
  const branchMatch = pathname.match(/^\/(branch[1-5])(\/|$)/);
  if (branchMatch) {
    const matchedPath = branchMatch[1]; // e.g. "branch1"
    const requiredId = matchedPath.replace("branch", "cabang"); // Maps "branch1" to "cabang1"
    
    // Check if user is logged in as this specific branch, or if they are the admin.
    if (auth_token !== requiredId && auth_token !== "admin") {
      return NextResponse.redirect(new URL("/login", request.url));
    }
    return NextResponse.next();
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico, sitemap.xml, robots.txt (metadata files)
     */
    '/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt).*)',
  ],
};
