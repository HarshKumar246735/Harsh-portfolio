"use client";

import { useLayoutEffect, useRef } from "react";
import { useVersion } from "@/shared/components/VersionSwitcher";

/* Every design opens at its start: a switch scrolls to the top before the new
   design is painted. The first page load is left alone, so reloads and #links
   still land where they should. Rendered after the page, so its layout effects
   (V3's scenes, for one) have run when this scrolls. */
export default function StartAtTop() {
  const version = useVersion();
  const shown = useRef(version);

  useLayoutEffect(() => {
    if (shown.current === version) return;
    shown.current = version;
    /* V1 lays out its sections one by one from its start (see AgentLayer). */
    document.documentElement.classList.remove("hero-first", "full-layout");
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [version]);

  return null;
}
