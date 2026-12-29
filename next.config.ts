import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const isDev = process.env.NODE_ENV !== "production";

const contentSecurityPolicy = [
  "default-src 'self'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self' https://googleads.g.doubleclick.net https://tpc.googlesyndication.com",
  "object-src 'none'",
  "worker-src 'self' blob:",
  "img-src 'self' data: https://pagead2.googlesyndication.com https://www.googletagservices.com https://*.doubleclick.net https://www.googletagmanager.com",
  "font-src 'self' https://fonts.gstatic.com",
  "style-src 'self' 'unsafe-inline'",
  `script-src 'self' 'unsafe-inline' https://pagead2.googlesyndication.com https://adservice.google.com https://www.googletagservices.com https://partner.googleadservices.com https://www.googletagmanager.com${isDev ? " 'unsafe-eval'" : ""}`,
  `connect-src 'self' https://pagead2.googlesyndication.com https://*.doubleclick.net https://adservice.google.com https://www.google-analytics.com${isDev ? " ws://localhost:* http://localhost:* http://127.0.0.1:*" : ""}`,
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Strict-Transport-Security", value: "max-age=63072000" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=()",
  },
];

const BLOG_TO_GUIDE_REDIRECTS: Array<{ blog: string; guide: string }> = [
  { blog: "zodiac-compatibility-guide", guide: "zodiac-compatibility-guide" },
  { blog: "venus-in-signs-guide", guide: "venus-in-signs-guide" },
  { blog: "synastry-explained", guide: "synastry-explained" },
  { blog: "guna-milan-explained", guide: "guna-milan-explained" },
  { blog: "twin-flame-astrology", guide: "twin-flame-astrology" },
  { blog: "moon-signs-emotional-needs", guide: "moon-signs-emotional-needs" },
  { blog: "composite-vs-synastry", guide: "composite-vs-synastry" },
  { blog: "breakup-astrology", guide: "breakup-astrology" },
  { blog: "numerology-love-guide", guide: "numerology-love-guide" },
  { blog: "moon-phases-love", guide: "moon-phases-love" },
  { blog: "venus-mars-chemistry", guide: "venus-mars-chemistry" },
  { blog: "saturn-in-love", guide: "saturn-and-commitment" },
];

const LOCALE_PREFIXES = "es|fr|de|pt|hi|it|ja|id|ar";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      {
        source: "/hi/kundli-matching",
        destination: "/hi/kundli-milan",
        permanent: true,
      },
      ...BLOG_TO_GUIDE_REDIRECTS.flatMap(({ blog, guide }) => [
        {
          source: `/blog/${blog}`,
          destination: `/guides/${guide}`,
          permanent: true,
        },
        {
          source: `/:locale(${LOCALE_PREFIXES})/blog/${blog}`,
          destination: `/:locale/guides/${guide}`,
          permanent: true,
        },
      ]),
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
    ];
  },
};

export default withNextIntl(nextConfig);
