import { NextResponse, type NextRequest } from "next/server";
import { verifyToken, SESSION_COOKIE } from "@/lib/token";

// Fast gate (signature check) for /admin pages. Every admin page/API ALSO re-validates the session against the database.
export async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  if (pathname.startsWith("/admin") && pathname !== "/admin/login") {
    const s = await verifyToken(req.cookies.get(SESSION_COOKIE)?.value);
    if (!s) return NextResponse.redirect(new URL("/admin/login", req.url));
  }
  return NextResponse.next();
}

export const config = { matcher: ["/admin/:path*"] };
