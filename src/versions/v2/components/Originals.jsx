"use client";

import Image from "next/image";
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { PROJECTS } from "@/shared/data/portfolio";
import { posterOf, TECH_LOGOS } from "../content";
import styles from "../series.module.css";
import { Brand } from "./Header";
import Picture from "./Picture";
import useSeries from "./useSeries";

/* On wide screens the section stays put (position: sticky) while scrolling
   moves the posters sideways. Everywhere else it is a row to swipe. */
const PINNED = "(min-width: 64rem) and (min-height: 600px) and (prefers-reduced-motion: no-preference)";

function usePinnedTrack() {
  const section = useRef(null);
  const track = useRef(null);

  /* Before paint, so the section has its full height when KeepPlace looks for
     the reader's place in this design. */
  useLayoutEffect(() => {
    const media = gsap.matchMedia();
    media.add(PINNED, () => {
      const element = section.current;
      const row = track.current;
      const now = { progress: 0 };
      let travel = 0;

      const draw = () => {
        row.style.transform = `translateX(${-now.progress * travel}px)`;
        element.style.setProperty("--progress", now.progress.toFixed(4));
      };
      /* The posters follow the scrolling with a little weight. */
      const follow = (duration) => {
        const { top, height } = element.getBoundingClientRect();
        const progress = gsap.utils.clamp(0, 1, -top / (height - window.innerHeight));
        gsap.to(now, { progress, duration, ease: "power2.out", overwrite: true, onUpdate: draw });
      };
      const measure = () => {
        travel = row.scrollWidth - row.clientWidth;
        element.style.setProperty("--travel", `${travel}px`);
        draw();
      };
      const onScroll = () => follow(0.35);

      element.dataset.pinned = "";
      measure();
      follow(0);

      const observer = new ResizeObserver(measure);
      observer.observe(row);
      window.addEventListener("scroll", onScroll, { passive: true });

      return () => {
        observer.disconnect();
        window.removeEventListener("scroll", onScroll);
        gsap.killTweensOf(now);
        delete element.dataset.pinned;
        row.style.transform = "";
        element.style.removeProperty("--travel");
        element.style.removeProperty("--progress");
      };
    });
    return () => media.revert();
  }, []);

  return { section, track };
}

/* A poster that gets focus from the keyboard may still be off the screen. */
function showPoster(event) {
  const section = event.currentTarget.closest("section");
  if (!("pinned" in section.dataset) || !event.target.matches(":focus-visible")) return;
  const { left, right } = event.currentTarget.getBoundingClientRect();
  if (left >= 0 && right <= window.innerWidth) return;
  window.scrollBy({ top: left - window.innerWidth * 0.2 });
}

function Poster({ project, index }) {
  const { openProject } = useSeries();
  const { id, title, type, text, tech, image, source, demo } = project;
  const { tone, photo } = posterOf(project);
  return (
    <li
      data-tone={tone}
      data-reveal=""
      style={{ "--i": index % 2 }}
      className={styles.poster}
      onFocus={showPoster}
    >
      <div className={styles.posterHead}>
        <Brand /> <span>Original</span>
        {demo && <em>Live</em>}
      </div>
      <div className={styles.scene} aria-hidden="true">
        <Image src={image} alt="" width={1650} height={1134} sizes="(min-width: 64rem) 32vw, 70vw" />
        <Image src={photo} alt="" width={900} height={600} sizes="(min-width: 64rem) 26vw, 60vw" />
      </div>
      <p className={styles.posterType}>{type.toLowerCase()}</p>
      <h3>{title}</h3>
      <p>{text}</p>
      <ul className={styles.posterTech} aria-label="Built with">
        {tech
          .filter((name) => TECH_LOGOS[name])
          .map((name) => (
            <li key={name} title={name}>
              <Picture src={TECH_LOGOS[name]} />
              <span className={styles.hidden}>{name}</span>
            </li>
          ))}
      </ul>
      <div className={styles.actions}>
        <button
          type="button"
          data-play=""
          className={styles.primary}
          onClick={() => openProject(id)}
          aria-label={`View ${title}`}
        >
          <span aria-hidden="true">▶</span> View Project
        </button>
        <a
          href={source}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.secondary}
          aria-label={`${title} on GitHub`}
        >
          GitHub ↗
        </a>
      </div>
    </li>
  );
}

export default function Originals() {
  const { section, track } = usePinnedTrack();
  return (
    <section ref={section} id="projects" className={styles.originals}>
      <div className={styles.stage}>
        <div ref={track} className={styles.track}>
          <div className={styles.trackIntro} data-reveal="">
            <p className={styles.kicker}>{PROJECTS.length} Originals</p>
            <h2>Originals</h2>
            <p>
              Four full-stack apps, each with its own client, API and database. Open one to use the
              live site right here.
            </p>
            <p className={styles.hint}>Scroll to browse →</p>
          </div>
          <ul>
            {PROJECTS.map((project, index) => (
              <Poster key={project.id} project={project} index={index} />
            ))}
          </ul>
        </div>
        <p className={styles.progress} aria-hidden="true">
          Originals <span />
        </p>
      </div>
    </section>
  );
}
