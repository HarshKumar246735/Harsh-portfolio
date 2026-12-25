import { useEffect, useRef } from "react";

/* Blocks with data-reveal come into focus as they enter the screen. They are
   only hidden once this runs, so the page is complete without it. "order"
   changes when sections move and the new ones have to be looked at again.
   Returns the ref for the element around all of them. */
export default function useReveal(order) {
  const root = useRef(null);

  useEffect(() => {
    const element = root.current;
    element.dataset.reveals = "";
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach(({ isIntersecting, target }) => {
          if (!isIntersecting) return;
          target.dataset.shown = "";
          observer.unobserve(target);
        }),
      { rootMargin: "0px 0px -7% 0px" }
    );
    element
      .querySelectorAll("[data-reveal]:not([data-shown])")
      .forEach((block) => observer.observe(block));
    return () => observer.disconnect();
  }, [order]);

  return root;
}
