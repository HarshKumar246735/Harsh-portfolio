"use client";

import { useEffect, useRef } from "react";
import { SECTIONS } from "../content";
import styles from "../series.module.css";
import Picture from "./Picture";
import Row from "./Row";
import useSeries from "./useSeries";

/* Like a watch list: the bar under a card shows how much of that section has
   been on screen. Written straight to the page, so scrolling renders nothing. */
export default function Explore() {
  const { profile } = useSeries();
  const box = useRef(null);
  const seen = useRef({});

  useEffect(() => {
    /* Kept here, because the ref is emptied first when the design changes. */
    const cards = box.current;
    let frame = 0;
    const measure = () => {
      frame = 0;
      cards.querySelectorAll("[data-section]").forEach((card) => {
        const { section } = card.dataset;
        const target = document.getElementById(section);
        if (!target) return;
        const { top, height } = target.getBoundingClientRect();
        const share = Math.min(1, Math.max(0, (window.innerHeight - top) / height));
        seen.current[section] = Math.max(seen.current[section] ?? 0, share);
        card.style.setProperty("--seen", seen.current[section].toFixed(3));
      });
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, [profile]);

  return (
    <div ref={box} className={styles.explore}>
      <div className={styles.rowHead}>
        <h2>Continue Exploring</h2>
        <p>Progress shows what you&apos;ve watched so far</p>
      </div>
      <Row key={profile.id} label="Continue Exploring">
        {profile.order.map((id, index) => {
          const { title, text, tone, image } = SECTIONS[id];
          return (
            <li key={id}>
              <a
                href={`#${id}`}
                data-section={id}
                data-tone={tone}
                data-play=""
                className={styles.episodeCard}
              >
                <Picture src={image} className={styles.cardImage} />
                <span className={styles.playIcon} aria-hidden="true">
                  ▶
                </span>
                <small>Episode {String(index + 1).padStart(2, "0")}</small>
                <strong>{title}</strong>
                <span className={styles.cardText}>{text}</span>
              </a>
            </li>
          );
        })}
      </Row>
    </div>
  );
}
