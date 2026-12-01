import { NextResponse, type NextRequest } from "next/server";
import { GATE_COOKIE, gateCredentials, verifyGateToken } from "@/lib/gate";

/** Entry hub is gated; co-branded /demo/* links stay public for prospect pitches. */
function isPublicPath(pathname: string): boolean {
  if (pathname === "/login") return true;
  if (pathname.startsWith("/api/gate/")) return true;
  if (pathname.startsWith("/demo/")) return true;
  if (pathname === "/api/demo-catalog") return true;
  if (pathname.startsWith("/_next/")) return true;
  if (pathname === "/favicon.ico" || pathname === "/favicon.svg") return true;
  if (pathname === "/icon" || pathname === "/apple-icon") return true;
  if (pathname === "/manifest.webmanifest" || pathname === "/manifest") return true;
  if (pathname === "/opengraph-image" || pathname === "/twitter-image") return true;
  if (pathname.startsWith("/tenants/")) return true;
  return false;
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (isPublicPath(pathname)) {
    return NextResponse.next();
  }

  const creds = gateCredentials();
  if (!creds) {
    // Local/dev without GATE_PASSWORD: leave open. Set env on Vercel to lock hubs.
    return NextResponse.next();
  }

  const token = request.cookies.get(GATE_COOKIE)?.value;
  const session = await verifyGateToken(token, creds.secret);
  if (session) {
    return NextResponse.next();
  }

  const login = new URL("/login", request.url);
  login.searchParams.set("next", pathname);
  return NextResponse.redirect(login);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image).*)"],
};
