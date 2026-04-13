import { NextResponse } from "next/server";
import { verifyTokenEdge } from "@/lib/auth-edge";
export function middleware(request) {
  const { pathname } = request.nextUrl;
  if (pathname.startsWith("/admin") && pathname !== "/admin-login") {
    const token = request.cookies.get("admin_token")?.value;
    console.log("Middleware Token:", token);
    console.log("Middleware Token:", !verifyTokenEdge(token));
    if (!token || !verifyTokenEdge(token)) {
      return NextResponse.redirect(new URL("/admin-login", request.url));
    }
  }
  return NextResponse.next();
}
export const config = { matcher: ["/admin/:path*"] };
