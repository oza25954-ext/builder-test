import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  // React Compiler
  // https://nextjs.org/docs/app/building-your-application/configuring/react-compiler
  // https://react.dev/learn/react-compiler
  // Automatically optimizes your React application by handling memoization for you, eliminating the need for manual useMemo, useCallback, and React.memo
  reactCompiler: true,

  // Security: Hide Next.js branding
  poweredByHeader: false,

  // Monorepo packages
  transpilePackages: [
    "@pegasus/design-system",
    "@pegasus/domain-profile",
    "@pegasus/i18n",
    "@pegasus/utils",
  ],
  // ... rest of config

  // Image Optimization
  images: {
    formats: ["image/avif", "image/webp"],
  },

  // Compiler Options
  compiler: {
    // Remove console.log in production (keep error and warn)
    removeConsole:
      process.env.NODE_ENV === "production"
        ? { exclude: ["error", "warn"] }
        : false,
  },

  // Performance Optimizations
  experimental: {
    // Improves tree-shaking for heavy libraries
    optimizePackageImports: ["@mui/material", "@mui/icons-material"],
  },

  // Dev Experience: Better logging for server fetches
  logging: {
    fetches: {
      fullUrl: true,
    },
  },

  // Proxy rewrites for local development (CORS workaround)
  rewrites: async () => {
    return [
      {
        source: "/local/mw/:path*",
        destination: "https://s1.ext.pozitron.com/butterfly-server/:path*",
      },
    ];
  },

  // Security Headers
  headers: async () => {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "X-DNS-Prefetch-Control",
            value: "on",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },
          {
            key: "Referrer-Policy",
            value: "origin-when-cross-origin",
          },
        ],
      },
    ];
  },

  ...(process.env.NEXTJS_STANDALONE === "true" && { output: "standalone" }),
};
export default withNextIntl(nextConfig);
