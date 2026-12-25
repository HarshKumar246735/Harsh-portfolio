/* Every portfolio design that exists, in the order the switcher lists them.
   Version N lives in src/versions/vN and is served by app/(portfolio)/v/N; V1 is
   the home page. Plain data, so next.config.mjs can read it as well.
   See "Adding a version" in the README. */
export const VERSIONS = [
  { id: 1, name: "Gasp Cursor", swatch: ["#e9e6df", "#88b83d"] },
  { id: 2, name: "The Series", swatch: ["#0b0b14", "#f0263c"] },
  { id: 3, name: "Blue Door", swatch: ["#05060f", "#3d86ea"] },
];

export const DEFAULT_VERSION = 1;

/* The version a URL asks for. Anything unknown is the default design. */
export function versionFromSearch(search) {
  const asked = new URLSearchParams(search).get("v");
  return VERSIONS.find(({ id }) => String(id) === asked)?.id ?? DEFAULT_VERSION;
}
