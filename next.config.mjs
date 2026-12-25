import { DEFAULT_VERSION, VERSIONS } from "./src/versions/registry.mjs";

/* ?v=2 is served by the static page app/(portfolio)/v/2. The default design is
   the home page itself, so unknown versions simply fall through to it. */
const otherVersions = VERSIONS.map(({ id }) => id)
  .filter((id) => id !== DEFAULT_VERSION)
  .join("|");

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  async rewrites() {
    return {
      beforeFiles: otherVersions
        ? [
            {
              source: "/:page(portfolio)?",
              has: [{ type: "query", key: "v", value: `(?<version>${otherVersions})` }],
              destination: "/v/:version",
            },
          ]
        : [],
      afterFiles: [{ source: "/portfolio", destination: "/" }],
      fallback: [],
    };
  },

  /* The address people see and share is always ?v=. */
  async redirects() {
    return [
      { source: "/v/:version", destination: "/portfolio?v=:version", permanent: false },
    ];
  },
};

export default nextConfig;
