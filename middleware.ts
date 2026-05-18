import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

const PUBLIC_CSP = [
  "default-src 'self'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "object-src 'none'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "style-src 'self' 'unsafe-inline'",
  "script-src 'self' 'unsafe-inline' https://va.vercel-scripts.com",
  "connect-src 'self' https://*.vercel-insights.com https://*.vercel-analytics.com",
  "worker-src 'self' blob:",
  "upgrade-insecure-requests",
].join("; ");

const KEYSTATIC_CSP = [
  "default-src 'self'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "object-src 'none'",
  "img-src 'self' data: blob: https://avatars.githubusercontent.com https://*.githubusercontent.com",
  "font-src 'self' data: https://fonts.gstatic.com",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "script-src 'self' 'unsafe-inline'",
  "connect-src 'self' https://api.github.com https://uploads.github.com",
  "worker-src 'self' blob:",
  "upgrade-insecure-requests",
].join("; ");

export function middleware(request: NextRequest) {
  const response = NextResponse.next();

  if (process.env.NODE_ENV !== "production") {
    return response;
  }

  const { pathname } = request.nextUrl;
  const isKeystatic =
    pathname.startsWith("/keystatic") || pathname.startsWith("/api/keystatic");

  response.headers.set(
    "Content-Security-Policy",
    isKeystatic ? KEYSTATIC_CSP : PUBLIC_CSP,
  );
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
