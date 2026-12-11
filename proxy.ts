import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

// The design system's device previews show /design-system/frames/* inside the
// site's own pages, so only those may be framed, and only by this site.
const publicCsp = (frameAncestors: string) =>
  [
    "default-src 'self'",
    "base-uri 'self'",
    "form-action 'self'",
    `frame-ancestors ${frameAncestors}`,
    "object-src 'none'",
    "img-src 'self' data: blob:",
    "font-src 'self' data:",
    "style-src 'self' 'unsafe-inline'",
    "script-src 'self' 'unsafe-inline' https://va.vercel-scripts.com",
    "connect-src 'self' https://*.vercel-insights.com https://*.vercel-analytics.com",
    "worker-src 'self' blob:",
    "upgrade-insecure-requests",
  ].join("; ");

const PUBLIC_CSP = publicCsp("'none'");
const FRAME_PREVIEW_CSP = publicCsp("'self'");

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

export function proxy(request: NextRequest) {
  const response = NextResponse.next();

  if (process.env.NODE_ENV !== "production") {
    return response;
  }

  const { pathname } = request.nextUrl;
  const isKeystatic =
    pathname.startsWith("/keystatic") || pathname.startsWith("/api/keystatic");

  const isFramePreview = pathname.startsWith("/design-system/frames/");

  response.headers.set(
    "Content-Security-Policy",
    isKeystatic ? KEYSTATIC_CSP : isFramePreview ? FRAME_PREVIEW_CSP : PUBLIC_CSP,
  );
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
