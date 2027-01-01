import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE, isValidSession } from "@/lib/session";

const isDevelopment = process.env.NODE_ENV === "development";

function contentSecurityPolicy(nonce: string) {
  const analytics = process.env.NEXT_PUBLIC_GA_ID
    ? "https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com"
    : "";

  return [
    "default-src 'self'",
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic'${isDevelopment ? " 'unsafe-eval'" : ""}`,
    "style-src 'self' 'unsafe-inline'",
    `img-src 'self' data: ${analytics}`,
    "font-src 'self'",
    `connect-src 'self' ${analytics}${isDevelopment ? " ws:" : ""}`,
    "object-src 'none'",
    "base-uri 'none'",
    "form-action 'self'",
    "frame-ancestors 'none'",
  ]
    .map((rule) => rule.trim())
    .join("; ");
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // First check. Every admin page and API route checks the session again itself.
  if (pathname.startsWith("/admin") && pathname !== "/admin/login") {
    const signedIn = await isValidSession(request.cookies.get(SESSION_COOKIE)?.value);
    if (!signedIn) return NextResponse.redirect(new URL("/admin/login", request.url));
  }

  // public/home.html is a fixed file, so it cannot carry a per request nonce
  if (pathname === "/" || pathname === "/home.html") {
    const home = NextResponse.next();
    home.headers.set(
      "Content-Security-Policy",
      [
        "default-src 'self'",
        "script-src 'self' 'unsafe-inline'",
        "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
        "font-src https://fonts.gstatic.com",
        "img-src 'self' data:",
        "connect-src 'self' https://formspree.io",
        "object-src 'none'",
        "base-uri 'none'",
        "form-action 'self'",
        "frame-ancestors 'none'",
      ].join("; "),
    );
    return home;
  }

  const nonce = btoa(crypto.randomUUID());
  const policy = contentSecurityPolicy(nonce);
  const headers = new Headers(request.headers);
  headers.set("Content-Security-Policy", policy); // Next.js reads the nonce from here

  const response = NextResponse.next({ request: { headers } });
  response.headers.set("Content-Security-Policy", policy);
  return response;
}

export const config = {
  matcher: [
    {
      source: "/((?!api|_next/static|_next/image|images|og|.*\\.(?:pdf|svg|png|ico|txt|xml)$).*)",
      missing: [
        { type: "header", key: "next-router-prefetch" },
        { type: "header", key: "purpose", value: "prefetch" },
      ],
    },
  ],
};
