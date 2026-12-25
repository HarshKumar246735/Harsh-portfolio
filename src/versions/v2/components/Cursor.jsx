"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import styles from "../series.module.css";

/* A dot that turns into a play button over things that can be played, and into
   a ring over other links. Only with a mouse, and only where the page can draw
   it: over a live project or the version switcher the normal cursor is back. */
export default function Cursor({ root }) {
  const dot = useRef(null);

  useEffect(() => {
    const area = root.current;
    const element = dot.current;
    const fits = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)"
    );
    if (!fits.matches) return;

    const x = gsap.quickTo(element, "x", { duration: 0.18, ease: "power3" });
    const y = gsap.quickTo(element, "y", { duration: 0.18, ease: "power3" });

    const hide = () => {
      delete area.dataset.cursor;
    };
    const onMove = ({ pointerType, target, clientX, clientY }) => {
      if (
        pointerType !== "mouse" ||
        !area.contains(target) ||
        target.closest("dialog, iframe")
      ) {
        hide();
        return;
      }
      if (!area.dataset.cursor) gsap.set(element, { x: clientX, y: clientY });
      x(clientX);
      y(clientY);
      area.dataset.cursor = target.closest("[data-play]")
        ? "play"
        : target.closest("a, button")
          ? "ring"
          : "dot";
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", hide);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", hide);
      hide();
      gsap.killTweensOf(element);
    };
  }, [root]);

  return (
    <div ref={dot} aria-hidden="true" className={styles.cursor}>
      <i>▶</i>
    </div>
  );
}
