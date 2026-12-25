"use client";

import Image from "next/image";
import { BIO, HERO_CHIPS, HERO_FACTS, NAME, ORBIT, PORTRAIT, ROLE } from "../content";
import styles from "../series.module.css";
import Picture from "./Picture";
import useSeries from "./useSeries";

export default function Hero() {
  const { profile, replay } = useSeries();
  const { label, href } = profile.action;
  const newTab = href.startsWith("#") ? {} : { target: "_blank", rel: "noopener noreferrer" };

  return (
    <section id="home" className={styles.hero}>
      <div className={styles.heroArt} data-enter="art">
        <div className={styles.halo} />
        <ul className={styles.orbit} aria-hidden="true">
          {ORBIT.map((src, index) => (
            <li key={src} style={{ "--at": `${(360 / ORBIT.length) * index}deg` }}>
              <Picture src={src} />
            </li>
          ))}
        </ul>
        <Image
          {...PORTRAIT}
          alt={`${NAME.full}, smiling, in a white kurta with a red and teal scarf`}
          sizes="(min-width: 64rem) 40vw, 90vw"
          preload
        />
        <ul className={styles.chips}>
          {HERO_CHIPS.map(({ title, text, now }) => (
            <li key={title} data-now={now ? "" : undefined}>
              <strong>{title}</strong>
              {text}
            </li>
          ))}
        </ul>
      </div>

      <div className={styles.heroText}>
        <h1 data-enter="" style={{ "--i": 1 }}>
          <span className={styles.heroName}>{NAME.first}</span>
          <span className={styles.theSeries}>The Series</span>
          <span className={styles.hidden}>, the portfolio of {NAME.full}</span>
        </h1>
        <ul data-enter="" style={{ "--i": 2 }} className={styles.heroFacts}>
          {HERO_FACTS.map((fact) => (
            <li key={fact}>{fact}</li>
          ))}
        </ul>
        <p data-enter="" style={{ "--i": 3 }} className={styles.role}>
          {ROLE.join(" • ")}
        </p>
        <p data-enter="" style={{ "--i": 4 }} className={styles.bio}>
          {BIO}
        </p>
        <div data-enter="" style={{ "--i": 5 }} className={styles.actions}>
          <button type="button" className={styles.primary} onClick={replay}>
            <span aria-hidden="true">▶</span> Play Intro
          </button>
          <a href={href} {...newTab} className={styles.secondary}>
            {label}
          </a>
          <a href="#about" className={styles.info} aria-label="More about me">
            i
          </a>
        </div>
      </div>
    </section>
  );
}
