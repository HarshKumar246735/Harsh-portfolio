"use client";

import { useEffect, useRef } from "react";

const ORBS = [
  "top-[40%] left-[46%] size-[15px]",
  "top-[28%] right-[7%] size-2.5",
  "bottom-[18%] left-[52%] size-2",
];

/* Small spheres that follow the mouse a little, each at its own strength. */
export default function HeroOrbs() {
  const ref = useRef(null);

  useEffect(() => {
    const onMove = (event) => {
      const x = (event.clientX / window.innerWidth - 0.5) * 2;
      const y = (event.clientY / window.innerHeight - 0.5) * 2;
      [...ref.current.children].forEach((orb, index) => {
        const strength = (index + 1) * 5;
        orb.style.transform = `translate(${x * strength}px, ${y * strength}px)`;
      });
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <div ref={ref} aria-hidden="true">
      {ORBS.map((position) => (
        <div
          key={position}
          className={`pointer-events-none absolute z-2 rounded-full bg-[radial-gradient(circle_at_30%_30%,#eaffbd,var(--color-leaf))] shadow-[0_10px_40px_rgba(130,180,60,0.3)] transition-transform duration-250 ease-out ${position}`}
        />
      ))}
    </div>
  );
}
