import { PROJECTS } from "@/shared/data/portfolio";

/* Browsers do not tell a page that a site refused to be embedded, so the
   headers are read here instead. Only projects in the shared list are checked,
   and each answer is kept for an hour. */
const HOUR = 3600;

function allowsEmbedding(headers, origin) {
  /* When both are sent, browsers follow frame-ancestors and ignore the other. */
  const ancestors = (headers.get("content-security-policy") ?? "")
    .split(/[;,]/)
    .map((rule) => rule.trim().toLowerCase().split(/\s+/))
    .find(([name]) => name === "frame-ancestors");
  if (ancestors) {
    const { host, protocol } = new URL(origin);
    return ancestors.some((source) => ["*", protocol, host, origin].includes(source));
  }
  return !headers.get("x-frame-options");
}

async function check(url, origin) {
  try {
    const response = await fetch(url, {
      signal: AbortSignal.timeout(8000),
      next: { revalidate: HOUR },
    });
    if (!response.ok) return "down";
    return allowsEmbedding(response.headers, origin) ? "ok" : "blocked";
  } catch {
    return "down";
  }
}

export async function GET(request) {
  const { searchParams, origin } = request.nextUrl;
  const project = PROJECTS.find(({ id }) => id === searchParams.get("id"));
  if (!project?.demo) return Response.json({ state: "none" }, { status: 404 });

  const state = await check(project.demo, origin);
  return Response.json(
    { state },
    { headers: { "Cache-Control": state === "down" ? "no-store" : `public, max-age=${HOUR}` } }
  );
}
