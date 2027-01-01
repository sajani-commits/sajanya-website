import type { Metadata, Viewport } from "next";
import { connection } from "next/server";
import "@fontsource/bebas-neue/latin-400.css";
import "@fontsource/jetbrains-mono/latin-500.css";
import "@fontsource-variable/figtree/index.css";
import "@fontsource-variable/inter/index.css";
import "./globals.css";
import { site } from "@/data/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION || undefined },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#101214",
  viewportFit: "cover",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  // Render per request, so every page gets a fresh nonce for the Content-Security-Policy
  await connection();

  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
