/* Every portfolio design that exists, in the order the switcher lists them.
   Version N lives in src/versions/vN and is served at /v/N; V1 is the home
   page. Plain data, so next.config.mjs can read it as well.
   See "Adding a version" in the README. */
export const VERSIONS = [
  { id: 1, name: "Gasp Cursor", swatch: ["#e9e6df", "#88b83d"] },
  { id: 2, name: "The Series", swatch: ["#0b0b14", "#f0263c"] },
  { id: 3, name: "Blue Door", swatch: ["#05060f", "#3d86ea"] },
];

export const DEFAULT_VERSION = 1;

/* Where a design is served. Each one has its own path: the router keeps what
   it has fetched by path, so designs that shared one would be mixed up. */
export function versionHref(id) {
  return id === DEFAULT_VERSION ? "/" : `/v/${id}`;
}

/* The design a path shows. Anything unknown is the default design. */
export function versionFromPath(pathname) {
  const id = Number(pathname.match(/^\/v\/(\d+)\/?$/)?.[1]);
  return VERSIONS.some((version) => version.id === id) ? id : DEFAULT_VERSION;
}
