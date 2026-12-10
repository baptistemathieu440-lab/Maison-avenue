import type { NextConfig } from "next";

/**
 * En-têtes de sécurité appliqués à toutes les réponses.
 * La Content-Security-Policy autorise uniquement le domaine du site,
 * plus l'outil d'audience si vous en activez un (voir src/config/analytics.ts).
 */
const analyticsHost = process.env.NEXT_PUBLIC_PLAUSIBLE_SCRIPT_URL
  ? new URL(process.env.NEXT_PUBLIC_PLAUSIBLE_SCRIPT_URL).origin
  : process.env.NEXT_PUBLIC_ANALYTICS_PROVIDER === "plausible"
    ? "https://plausible.io"
    : "";

const isDev = process.env.NODE_ENV !== "production";

const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""} ${analyticsHost}`.trim(),
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  `connect-src 'self' ${analyticsHost}`.trim(),
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  /** Anciennes adresses (version anglaise) redirigées vers les nouvelles. */
  async redirects() {
    const moved: [string, string][] = [
      ["/business", "/professionnels"],
      ["/personal", "/particuliers"],
      ["/boutique/business-identity-pack", "/boutique/pack-identite-pro"],
      ["/boutique/social-media-pack", "/boutique/pack-reseaux-sociaux"],
      ["/boutique/restaurant-menu-pack", "/boutique/pack-menu-restaurant"],
      ["/boutique/career-bundle", "/boutique/pack-carriere"],
      ["/boutique/budget-planner", "/boutique/planificateur-budget"],
      ["/boutique/business-plan-template", "/boutique/modele-business-plan"],
      ["/boutique/sales-tracker", "/boutique/suivi-des-ventes"],
      ["/boutique/personal-planner", "/boutique/agenda-personnel"],
      ["/boutique/business-starter-bundle", "/boutique/pack-lancement-activite"],
    ];
    return moved.map(([source, destination]) => ({ source, destination, permanent: true }));
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
