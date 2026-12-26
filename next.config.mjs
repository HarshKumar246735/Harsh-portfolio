import { DEFAULT_VERSION, VERSIONS } from "./src/versions/registry.mjs";

/* Design N is the static page app/(portfolio)/v/N, at /v/N; the default design
   is the home page. Older links (/?v=3, /portfolio?v=3, /portfolio) are sent
   to the same address. Unknown versions fall through to the home page. */
const otherVersions = VERSIONS.map(({ id }) => id)
  .filter((id) => id !== DEFAULT_VERSION)
  .join("|");

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  async redirects() {
    return [
      ...(otherVersions
        ? [
            {
              source: "/:page(portfolio)?",
              has: [{ type: "query", key: "v", value: `(?<version>${otherVersions})` }],
              destination: "/v/:version",
              permanent: false,
            },
          ]
        : []),
      { source: "/portfolio", destination: "/", permanent: false },
    ];
  },
};

export default nextConfig;
