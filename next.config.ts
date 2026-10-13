import type { NextConfig } from "next";

/**
 * 'unsafe-inline' on script/style is required because the site renders JSON-LD via
 * inline <script> tags (dangerouslySetInnerHTML) throughout, and Next.js/Framer Motion
 * inject inline styles. A nonce-based CSP would remove the need for it but requires
 * middleware to thread a per-request nonce through every inline script/style.
 */
// React/Next.js dev mode uses eval() for error overlays and stack traces (never in production builds).
// googletagmanager.com / google-analytics.com are allowed for GA4 (see components/layout/Analytics.tsx).
const gaScript = "https://www.googletagmanager.com";
const scriptSrc = process.env.NODE_ENV === "development"
  ? `script-src 'self' 'unsafe-inline' 'unsafe-eval' ${gaScript}`
  : `script-src 'self' 'unsafe-inline' ${gaScript}`;

const csp = [
  "default-src 'self'",
  scriptSrc,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: https://www.google-analytics.com https://www.googletagmanager.com",
  "font-src 'self' data:",
  "connect-src 'self' https://www.google-analytics.com https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com",
  "frame-ancestors 'self'",
  "base-uri 'self'",
  "form-action 'self'",
].join("; ");

const securityHeaders = [
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Content-Security-Policy", value: csp },
];

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
