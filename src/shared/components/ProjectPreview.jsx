"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

/* A project's real site, running inside the page. Every design uses this, and
   colors it with the --preview-* variables on any element around it.

   phase: idle > loading > live, or one of blocked (refuses to be embedded),
   down (not answering) and none (not deployed), which show a screenshot that is
   labeled as one.
   server: the API behind the site, which sleeps when nobody is using it. */

const DESKTOP = 1100; /* px the site is laid out at, then scaled to fit */
const PHONE = 448; /* narrower previews show the site's own mobile layout */
const WAKE_LIMIT = 75_000; /* a sleeping server took about 40 seconds */
const AWAKE = 1000; /* one that is awake answers well within this */
const COVER = 6000; /* loading ends with the last image, long after the site works */

const UNAVAILABLE = {
  blocked: "This site does not allow being embedded.",
  down: "The live site is not responding right now.",
  none: "This project has no live deployment.",
};

const SERVER_NOTES = {
  waking: "Demo server is waking up…",
  down: "Demo server is not responding",
};

const pause = (time) => new Promise((resolve) => setTimeout(resolve, time));

/* One request per server, however often the page is mounted again. The answer
   itself may be off limits to other sites, which also is an error here, so only
   running out of time means that nobody answered. */
const awake = new Map();

function wake(url) {
  if (!url) return Promise.resolve(true);
  if (!awake.has(url)) {
    const answer = fetch(url, {
      mode: "no-cors",
      cache: "no-store",
      signal: AbortSignal.timeout(WAKE_LIMIT),
    }).then(
      () => true,
      ({ name }) => {
        if (name !== "TimeoutError") return true;
        awake.delete(url);
        return false;
      }
    );
    awake.set(url, answer);
  }
  return awake.get(url);
}

/* If the check itself fails, the site gets the benefit of the doubt. */
async function checkSite(id) {
  try {
    const response = await fetch(`/api/preview?id=${id}`, {
      signal: AbortSignal.timeout(10_000),
    });
    return (await response.json()).state ?? "ok";
  } catch {
    return "ok";
  }
}

/* Calls back once, when the element is within "margin" of the screen. */
function whenNear(element, margin, callback) {
  const observer = new IntersectionObserver(
    (entries) => {
      if (!entries.some(({ isIntersecting }) => isIntersecting)) return;
      observer.disconnect();
      callback();
    },
    { rootMargin: margin }
  );
  observer.observe(element);
  return () => observer.disconnect();
}

const ICONS = {
  reload: "M13.5 8a5.5 5.5 0 1 1-1.6-3.9M13.5 1.5v3h-3",
  expand: "M9.5 2.5h4v4M6.5 13.5h-4v-4M13.5 2.5l-4.5 4.5M2.5 13.5 7 9",
  shrink: "M13 7H9V3M3 9h4v4M9 7l4.5-4.5M7 9l-4.5 4.5",
  open: "M6.5 3h-4v10.5H13v-4M9.5 2.5h4v4M13.5 2.5 7.5 8.5",
};

function Icon({ name }) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className="size-4 fill-none stroke-current stroke-[1.4]">
      <path d={ICONS[name]} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const TOOL =
  "flex size-9 items-center justify-center rounded-lg opacity-65 transition hover:bg-current/10 hover:opacity-100";

function Progress({ className }) {
  return (
    <span className={`block overflow-hidden bg-current/12 ${className}`}>
      <span className="block h-full w-2/5 animate-preview-bar rounded-full bg-(--accent)" />
    </span>
  );
}

function Waiting({ title }) {
  return (
    <div role="status" className="flex size-full flex-col items-center justify-center gap-5 p-6">
      <Progress className="h-1 w-40 rounded-full" />
      <span className="text-[14px] leading-normal font-semibold">Opening {title}</span>
    </div>
  );
}

function Screenshot({ project, reason }) {
  const { title, image, demo } = project;
  return (
    <>
      <Image
        src={image}
        alt={`Screenshot of ${title}`}
        fill
        sizes="(min-width: 64rem) 760px, 95vw"
        className="object-cover object-left-top"
      />
      <div className="absolute inset-x-3 bottom-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-(--line) bg-(--surface) p-3 pl-4 text-left text-[13px] leading-normal">
        <span className="min-w-0 flex-1 basis-[180px]">
          <strong className="block font-semibold">Screenshot, not a live preview</strong>
          <span className="opacity-70">{UNAVAILABLE[reason]}</span>
        </span>
        {demo && (
          <a
            href={demo}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg bg-(--ink) px-4 py-2 font-semibold text-(--surface)"
          >
            Open Live Project
          </a>
        )}
      </div>
    </>
  );
}

export default function ProjectPreview({ project, className = "" }) {
  const { id, title, demo, api } = project;
  const frame = useRef(null);
  const screen = useRef(null);
  const site = useRef(null);
  const [phase, setPhase] = useState(demo ? "idle" : "none");
  const [server, setServer] = useState("waking");
  const [visit, setVisit] = useState(0);
  const [covered, setCovered] = useState(true);
  const [full, setFull] = useState(false);

  const load = () => {
    setPhase("loading");
    setCovered(true);
    setVisit((count) => count + 1);
  };

  /* Servers are woken two screens ahead, and the site is loaded once its preview
     is close. If its server answers later than that, the site is loaded again
     to fill in its data, unless the visitor is already using it. */
  useEffect(() => {
    if (!demo) return;
    let active = true;
    let opened = false;

    const start = async () => {
      const state = await checkSite(id);
      if (!active) return;
      if (state !== "ok") {
        setPhase(state);
        return;
      }
      const answer = wake(api).then((up) => {
        if (!active) return;
        setServer(up ? "up" : "down");
        if (up && opened && document.activeElement !== site.current) load();
      });
      await Promise.race([answer, pause(AWAKE)]);
      if (!active) return;
      opened = true;
      setPhase("loading");
    };

    const stops = [
      whenNear(frame.current, "200% 0px", () => wake(api)),
      whenNear(frame.current, "300px 0px", start),
    ];
    return () => {
      active = false;
      stops.forEach((stop) => stop());
    };
  }, [id, demo, api]);

  useEffect(() => {
    if (phase !== "loading") return;
    const timer = setTimeout(() => setCovered(false), COVER);
    return () => clearTimeout(timer);
  }, [phase, visit]);

  useEffect(() => {
    const element = screen.current;
    const observer = new ResizeObserver(([{ contentRect }]) => {
      const { width } = contentRect;
      const zoom = width < PHONE ? 1 : Math.min(1, width / DESKTOP);
      element.style.setProperty("--zoom", zoom);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onChange = () => setFull(document.fullscreenElement === frame.current);
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  const embedded = phase === "loading" || phase === "live";
  const visible = phase === "live" || (phase === "loading" && !covered);
  const unavailable = phase in UNAVAILABLE;
  const label = unavailable ? "Screenshot" : phase === "live" ? "Live" : "Loading";
  const address = demo ? new URL(demo).host : title;

  return (
    <figure
      ref={frame}
      className={`@container flex min-w-0 flex-col overflow-hidden rounded-(--preview-radius,18px) border border-(--line) bg-(--surface) text-(--ink) shadow-(--preview-shadow,0_24px_60px_rgb(0_0_0/0.12)) [--accent:var(--preview-accent,#6f9f2a)] [--ink:var(--preview-text,#191a17)] [--line:var(--preview-border,rgb(0_0_0/0.14))] [--surface:var(--preview-bg,#fbfaf7)] ${className}`}
    >
      <figcaption className="flex h-12 flex-none items-center gap-2 border-b border-(--line) pr-1.5 pl-4 text-left text-[12px] leading-none">
        <span
          className={`size-2 flex-none rounded-full ${phase === "live" ? "bg-(--accent)" : "bg-current/30"}`}
        />
        <span className="flex-none font-semibold">{label}</span>
        <span className="min-w-0 flex-1 truncate py-1 pl-1 opacity-60">
          {(embedded && SERVER_NOTES[server]) || address}
        </span>
        {visible && (
          <button
            type="button"
            aria-label={`Reload ${title}`}
            title="Reload"
            className={TOOL}
            onClick={load}
          >
            <Icon name="reload" />
          </button>
        )}
        {visible && document.fullscreenEnabled && (
          <button
            type="button"
            aria-label={full ? "Exit full screen" : `Show ${title} in full screen`}
            title={full ? "Exit full screen" : "Full screen"}
            className={TOOL}
            onClick={() =>
              full ? document.exitFullscreen() : frame.current.requestFullscreen()
            }
          >
            <Icon name={full ? "shrink" : "expand"} />
          </button>
        )}
        {demo && (
          <a
            href={demo}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${title} in a new tab`}
            title="Open in a new tab"
            className={TOOL}
          >
            <Icon name="open" />
          </a>
        )}
      </figcaption>

      <div
        ref={screen}
        className={`relative overflow-hidden ${full ? "flex-1" : "aspect-4/5 @md:aspect-16/11"}`}
      >
        {embedded && (
          <iframe
            key={visit}
            ref={site}
            src={demo}
            title={`${title}, live application`}
            onLoad={() => setPhase("live")}
            sandbox="allow-scripts allow-same-origin allow-forms allow-modals allow-downloads allow-popups allow-popups-to-escape-sandbox"
            allow="fullscreen; clipboard-write; geolocation; camera; encrypted-media; picture-in-picture"
            className="absolute top-0 left-0 h-[calc(100%/var(--zoom,1))] w-[calc(100%/var(--zoom,1))] origin-top-left scale-(--zoom) border-0 bg-white"
          />
        )}
        {visible && phase === "loading" && <Progress className="absolute inset-x-0 top-0 h-0.5" />}
        {unavailable ? (
          <Screenshot project={project} reason={phase} />
        ) : (
          <div
            className={`absolute inset-0 bg-(--surface) transition duration-500 ${visible ? "invisible opacity-0" : ""}`}
          >
            {!visible && <Waiting title={title} />}
          </div>
        )}
      </div>
    </figure>
  );
}
