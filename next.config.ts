import type { NextConfig } from "next";

// CSP lives in middleware.ts so it can vary by path (the Keystatic admin
// needs a looser policy than the public site).
const securityHeaders = [
  {
    key: "Strict-Transport-Security",
    value: "max-age=31536000; includeSubDomains",
  },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  },
];

const nextConfig: NextConfig = {
  allowedDevOrigins: ["127.0.0.1"],
  // The style guide was renamed the design system (Ellie, 8 Dec 2026).
  async redirects() {
    return [
      // The design system overview was folded into the style guide
      // (Ellie, 14 Dec 2026).
      {
        source: "/design-system",
        destination: "/design-system/style-guide",
        permanent: false,
      },
      {
        source: "/styleguide",
        destination: "/design-system/style-guide",
        permanent: true,
      },
      {
        source: "/styleguide/:path*",
        destination: "/design-system/:path*",
        permanent: true,
      },
    ];
  },
  async headers() {
    if (process.env.NODE_ENV !== "production") {
      return [];
    }

    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
    ];
  },
  images: {
    qualities: [75, 90],
  },
};

export default nextConfig;
