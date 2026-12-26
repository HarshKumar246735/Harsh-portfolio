import { useLayoutEffect, useRef, useSyncExternalStore } from "react";
import gsap from "gsap";

/* When the page plays with the scrolling. The stylesheets use the same query,
   so section heights are right before any script runs. */
export const LIVE =
  "(scripting: enabled) and (prefers-reduced-motion: no-preference) and (min-height: 540px)";

const LAG = 0.45; /* seconds the picture takes to catch up with the scrolling */
const ARC = 0.24; /* height of a rising dome, as a part of the screen */
const clamp = gsap.utils.clamp(0, 1);

/* How far the page has to scroll to play a section. The next section rises over
   the last screen of a "covered" one, which stays put meanwhile. */
const travelOf = (section) => {
  const screens = "covered" in section.dataset ? 2 : 1;
  return section.offsetHeight - screens * section.firstElementChild.offsetHeight;
};

function play(section, direct, report) {
  const scene = direct?.(section, report);
  const now = { progress: 0 };
  let target = null;

  const follow = (duration) => {
    const { top, height } = section.getBoundingClientRect();
    if ("dome" in section.dataset) {
      const arc = clamp(top / window.innerHeight) * ARC * window.innerHeight;
      section.style.borderRadius = arc ? `50% 50% 0 0 / ${arc}px ${arc}px 0 0` : "";
    }
    if (!scene) return;
    /* The hero is one screen high, so it plays while it leaves. */
    const progress = clamp(-top / (travelOf(section) || height));
    if (progress === target) return;
    target = progress;
    gsap.killTweensOf(now);
    if (duration) {
      gsap.to(now, { progress, duration, ease: "power2.out", onUpdate: draw });
    } else {
      now.progress = progress;
      draw();
    }
  };
  const draw = () => scene.draw(now.progress);
  const onScroll = () => follow(LAG);
  const onResize = () => {
    target = null;
    follow(0);
  };

  follow(0);
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onResize);
  return () => {
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("resize", onResize);
    gsap.killTweensOf(now);
    section.style.borderRadius = "";
    scene?.stop?.();
  };
}

/* Plays a section with the scrolling. "direct" sets the scene up and returns
   { draw(progress), stop() }; it can tell React about a step with "report".
   Both have to be the same function on every render. Away from the screen the
   section gets data-away, which pauses its animations (see globals.css). */
export default function useScene(direct, report) {
  const ref = useRef(null);

  /* Before paint, and before StartAtTop scrolls a new design to its start. */
  useLayoutEffect(() => {
    const section = ref.current;
    const watcher = new IntersectionObserver(([{ isIntersecting }]) =>
      section.toggleAttribute("data-away", !isIntersecting)
    );
    watcher.observe(section);
    const media = gsap.matchMedia();
    media.add(LIVE, () => play(section, direct, report));
    return () => {
      watcher.disconnect();
      media.revert();
    };
  }, [direct, report]);

  return ref;
}

const watchLive = (callback) => {
  const query = window.matchMedia(LIVE);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
};

export const useLive = () =>
  useSyncExternalStore(
    watchLive,
    () => window.matchMedia(LIVE).matches,
    () => false
  );

/* Turns even scrolling into steps: each one rests for "hold" of its length,
   then moves on to the next. */
export function restOnSteps(progress, count, hold = 0.5) {
  const at = progress * (count - 1 + hold);
  const step = Math.floor(at);
  const move = clamp((at - step - hold) / (1 - hold));
  return Math.min(count - 1, step + move * move * (3 - 2 * move));
}

/* Scrolls to a part of a playing section. */
export function scrollToPart(section, progress) {
  const top = section.getBoundingClientRect().top + window.scrollY;
  window.scrollTo({ top: top + progress * travelOf(section), behavior: "smooth" });
}
