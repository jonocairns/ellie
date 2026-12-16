import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import type { Viewport } from "next";
import type { ReactNode } from "react";
import { TouchPress } from "@/components/button/touch-press";

import { ThemeProvider } from "@/components/theme/theme-provider";
import { defaultMetadata } from "@/lib/metadata";
import { roleHex } from "@/tokens/build";
import "@fontsource-variable/newsreader";
import "@fontsource-variable/plus-jakarta-sans";
import "./tokens.css";
import "./globals.css";

export const metadata = defaultMetadata;

export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: roleHex("background", "light") },
    { media: "(prefers-color-scheme: dark)", color: roleHex("background", "dark") },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en-NZ" suppressHydrationWarning>
      <head>
        {/* Without JavaScript, show entrance-animated content straight away. */}
        <noscript>
          <style>{"[data-reveal]{opacity:1!important;transform:none!important}"}</style>
        </noscript>
      </head>
      <body>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          {children}
          <TouchPress />
        </ThemeProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
