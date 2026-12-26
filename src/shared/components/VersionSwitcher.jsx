"use client";

import {
  useEffect,
  useOptimistic,
  useRef,
  useState,
  useTransition,
  ViewTransition,
} from "react";
import { useRouter, useSelectedLayoutSegments } from "next/navigation";
import { DEFAULT_VERSION, VERSIONS, versionFromSearch } from "@/versions/registry.mjs";

/* The current address with another version; the rest of the query is kept. */
function versionHref(id) {
  const query = new URLSearchParams(window.location.search);
  query.set("v", id);
  return `${window.location.pathname}?${query}`;
}

/* The version on screen: /v/3 below this layout, or nothing for the default. */
export function useVersion() {
  return Number(useSelectedLayoutSegments().at(-1)) || DEFAULT_VERSION;
}

export default function VersionSwitcher() {
  const router = useRouter();
  const version = useVersion();
  const [pending, startTransition] = useTransition();
  /* The pill names the new design straight away, even if it is still loading. */
  const [shown, setShown] = useOptimistic(version);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const rootRef = useRef(null);
  const buttonRef = useRef(null);
  const optionRefs = useRef([]);
  const current = VERSIONS.find(({ id }) => id === shown);

  /* Every design is a small static page, so all of them are fetched (data,
     scripts, styles and fonts) once this one has loaded and the browser is
     idle. A switch then only has to draw the new design. Hovering an option
     still fetches it straight away (see prefetch below). */
  useEffect(() => {
    if (navigator.connection?.saveData) return;
    const idle = window.requestIdleCallback ?? ((callback) => setTimeout(callback, 1500));
    const cancel = window.cancelIdleCallback ?? clearTimeout;
    let handle = 0;
    const fetchAll = () => {
      handle = idle(
        () =>
          VERSIONS.forEach(({ id }) => id !== version && router.prefetch(versionHref(id))),
        { timeout: 4000 }
      );
    };
    if (document.readyState === "complete") fetchAll();
    else window.addEventListener("load", fetchAll, { once: true });
    return () => {
      window.removeEventListener("load", fetchAll);
      cancel(handle);
    };
  }, [router, version]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* A click on a #link makes a history entry the router does not know, and it
     ignores going back to one. If that entry has another ?v=, load it here. */
  useEffect(() => {
    const onPopState = (event) => {
      if (event.state || versionFromSearch(window.location.search) === version) return;
      router.replace(window.location.href, { scroll: false });
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, [router, version]);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event) =>
      !rootRef.current.contains(event.target) && setOpen(false);
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  const focusOption = (index) =>
    optionRefs.current.at(index % VERSIONS.length)?.focus({ preventScroll: true });

  const openMenu = (index = VERSIONS.indexOf(current)) => {
    setOpen(true);
    /* The menu can only take focus once it is visible, so opening it does not
       fade "visibility" (see its classes). */
    requestAnimationFrame(() => focusOption(index));
  };

  const closeMenu = () => {
    setOpen(false);
    buttonRef.current.focus({ preventScroll: true });
  };

  const prefetch = (id) => id !== version && router.prefetch(versionHref(id));

  const choose = (event, id) => {
    /* Ctrl-click and the like open the link in a new tab, as usual. */
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    closeMenu();
    if (id === shown) return;
    startTransition(() => {
      setShown(id);
      router.push(versionHref(id), { scroll: false });
    });
  };

  const onButtonKeyDown = (event) => {
    if (event.key === "Escape" && open) return closeMenu();
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    event.preventDefault();
    openMenu(event.key === "ArrowUp" ? -1 : undefined);
  };

  const onMenuKeyDown = (event) => {
    const index = optionRefs.current.indexOf(document.activeElement);
    const moves = { ArrowDown: index + 1, ArrowUp: index - 1, Home: 0, End: -1 };
    if (event.key in moves) focusOption(moves[event.key]);
    else if (event.key === "Escape") closeMenu();
    else if (event.key === " ") document.activeElement.click();
    else {
      /* Typing a version number, or the first letter of a name, goes to it. */
      const typed = VERSIONS.findIndex(
        ({ id, name }) =>
          String(id) === event.key || name[0].toLowerCase() === event.key.toLowerCase()
      );
      if (typed < 0 || event.ctrlKey || event.metaKey || event.altKey) return;
      focusOption(typed);
    }
    event.preventDefault();
    event.stopPropagation();
  };

  return (
    /* No height, so the page starts where it would without the switcher. Its
       place and colors come from the design on screen (see globals.css). */
    <div className="sticky top-0 z-88 h-0 text-left font-heading tracking-normal text-(--switcher-ink) print:hidden">
      {/* Named, so the pill stays still while the page behind it fades over. */}
      <ViewTransition name="version-switcher" default="none" update="auto">
        <div
          ref={rootRef}
          data-compact={(scrolled && !open) || undefined}
          onBlur={(event) =>
            !event.currentTarget.contains(event.relatedTarget) && setOpen(false)
          }
          className="group/switcher absolute top-(--switcher-top) left-(--switcher-left) w-max transition-[top,left] duration-300 data-compact:top-(--switcher-top-compact) data-compact:left-(--switcher-left-compact)"
        >
          {/* "before" makes the pill easier to hit without making it bigger. */}
          <button
            ref={buttonRef}
            type="button"
            aria-label={`Resume design: V${shown} — ${current.name}`}
            aria-haspopup="menu"
            aria-expanded={open}
            aria-controls="version-menu"
            onClick={() => (open ? closeMenu() : openMenu())}
            onKeyDown={onButtonKeyDown}
            className="relative flex h-7 items-center rounded-full border border-(--switcher-ink)/14 bg-(--switcher-surface)/60 pr-2.5 pl-2 text-[11.5px] leading-none font-semibold shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_8px_22px_-10px_rgba(0,0,0,0.4)] backdrop-blur-md backdrop-saturate-150 transition-[background-color,border-color,box-shadow] duration-300 before:absolute before:-inset-2 hover:border-(--switcher-accent)/60 hover:bg-(--switcher-surface)/85 aria-expanded:border-(--switcher-accent)/60 aria-expanded:bg-(--switcher-surface)/85 md:h-[30px] md:pr-3 md:pl-2.5 md:text-xs"
          >
            <span className="relative mr-2 flex size-3 items-center justify-center rounded-full border-[1.5px] border-(--switcher-accent)">
              <span className="size-[5px] rounded-full bg-(--switcher-accent)" />
              {pending && (
                <span className="absolute -inset-[1.5px] animate-ping rounded-full border border-(--switcher-accent)" />
              )}
            </span>
            V{shown}
            {/* The name folds away while reading, and comes back on hover. */}
            <span className="grid grid-cols-[1fr] transition-[grid-template-columns,opacity] duration-300 ease-out group-data-compact/switcher:not-group-hover/switcher:not-group-has-focus-visible/switcher:grid-cols-[0fr] group-data-compact/switcher:not-group-hover/switcher:not-group-has-focus-visible/switcher:opacity-0">
              <span className="min-w-0 overflow-hidden py-1 font-medium whitespace-nowrap">
                <span className="px-1.5 opacity-40">—</span>
                {current.name}
              </span>
            </span>
            <svg
              aria-hidden="true"
              viewBox="0 0 10 6"
              className="ml-2 w-2 fill-none stroke-current stroke-[1.6] opacity-60 transition-transform duration-300 group-has-aria-expanded/switcher:rotate-180"
            >
              <path d="M1 1l4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          <div
            id="version-menu"
            role="menu"
            aria-labelledby="version-menu-title"
            onKeyDown={onMenuKeyDown}
            className={`absolute top-full left-0 mt-2 max-h-[calc(100dvh-var(--switcher-top)-60px)] w-[236px] max-w-[calc(100vw-2rem)] origin-top-left overflow-y-auto rounded-2xl border border-(--switcher-ink)/12 bg-(--switcher-surface)/90 p-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.3),0_24px_60px_-18px_rgba(0,0,0,0.45)] backdrop-blur-xl backdrop-saturate-150 duration-200 ease-out ${
              open
                ? "transition-[opacity,scale,translate]"
                : "invisible -translate-y-1 scale-95 opacity-0 transition-[opacity,scale,translate,visibility]"
            }`}
          >
            <div
              id="version-menu-title"
              className="px-2.5 pt-1.5 pb-2 text-[10px] leading-none font-semibold tracking-[1.2px] uppercase opacity-60"
            >
              Select resume design
            </div>
            {VERSIONS.map(({ id, name, swatch }, index) => (
              <a
                key={id}
                ref={(element) => {
                  optionRefs.current[index] = element;
                }}
                href={`?v=${id}`}
                role="menuitemradio"
                aria-checked={id === shown}
                tabIndex={-1}
                onPointerEnter={() => prefetch(id)}
                onPointerDown={() => prefetch(id)}
                onFocus={() => prefetch(id)}
                onClick={(event) => choose(event, id)}
                className="flex h-[34px] items-center rounded-[10px] px-2.5 text-[13px] leading-none font-medium transition-colors duration-150 hover:bg-(--switcher-ink)/7 focus-visible:-outline-offset-2 focus-visible:outline-(--switcher-accent) aria-checked:bg-(--switcher-accent)/14 aria-checked:font-semibold pointer-coarse:h-11"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 12 10"
                  className={`mr-2 w-3 fill-none stroke-(--switcher-accent) stroke-2 ${
                    id === shown ? "" : "invisible"
                  }`}
                >
                  <path d="M1 5.2l3.2 3.3L11 1.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span className="w-[26px] tabular-nums opacity-60">V{id}</span>
                {name}
                <span
                  aria-hidden="true"
                  style={{
                    background: `linear-gradient(135deg, ${swatch[0]} 50%, ${swatch[1]} 50%)`,
                  }}
                  className="ml-auto size-3.5 rounded-full border border-(--switcher-ink)/20"
                />
              </a>
            ))}
          </div>
        </div>
      </ViewTransition>
    </div>
  );
}
