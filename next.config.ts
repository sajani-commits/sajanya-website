import type { NextConfig } from "next";

// The Content-Security-Policy is set in proxy.ts because it needs a fresh nonce per request.
const securityHeaders = [
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "Cross-Origin-Resource-Policy", value: "same-site" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  productionBrowserSourceMaps: false,
  reactStrictMode: true,

  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      {
        source: "/admin/:path*",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
          { key: "Cache-Control", value: "no-store" },
        ],
      },
      // Link previews on other sites need to load these
      { source: "/og/:path*", headers: [{ key: "Cross-Origin-Resource-Policy", value: "cross-origin" }] },
      { source: "/images/:path*", headers: [{ key: "Cross-Origin-Resource-Policy", value: "cross-origin" }] },
    ];
  },

  // The home page is the designed HTML file in public/home.html
  async rewrites() {
    return { beforeFiles: [{ source: "/", destination: "/home.html" }], afterFiles: [], fallback: [] };
  },

  async redirects() {
    return [
      { source: "/home", destination: "/", permanent: true },
      { source: "/all-projects", destination: "/projects", permanent: true },
      { source: "/case-studies", destination: "/projects", permanent: true },
      { source: "/articles", destination: "/blog", permanent: true },
      { source: "/contact", destination: "/#contact", permanent: false },
      { source: "/cv", destination: "/Sajanya_Nandakumar_CV.pdf", permanent: false },
    ];
  },
};

export default nextConfig;
