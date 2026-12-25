"use client";

import { JOB, LINKS } from "@/shared/data/portfolio";
import { ENDING_PROPS, NAME, ROLE } from "../content";
import styles from "../series.module.css";
import { Brand } from "./Header";
import Picture from "./Picture";
import useSeries from "./useSeries";

export default function Ending() {
  const { replay } = useSeries();
  return (
    <section id="contact" className={styles.ending}>
      <div className={styles.props} aria-hidden="true">
        {ENDING_PROPS.map((src) => (
          <Picture key={src} src={src} sizes="200px" />
        ))}
      </div>
      <div data-reveal="">
        <p className={styles.kicker}>The next episode</p>
        <h2>To be continued...</h2>
        <p className={styles.endingName}>{NAME.full}</p>
        <p className={styles.role}>
          {ROLE[0]} • {JOB.role} at {JOB.short}
        </p>
        <div className={styles.actions}>
          <a href={LINKS.email} data-play="" className={styles.hot}>
            <span aria-hidden="true">▶</span> Let&apos;s build
          </a>
          <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn ↗
          </a>
          <a href={LINKS.github} target="_blank" rel="noopener noreferrer">
            GitHub ↗
          </a>
          <a href={LINKS.phone}>Call</a>
        </div>
        <p className={styles.again}>
          <a href="#home">↺ Watch again</a>
          <button type="button" onClick={replay}>
            ▶ Replay opening
          </button>
        </p>
      </div>
      <footer>
        <Brand />
        <p>
          © 2026 {NAME.full}. A personal, streaming-inspired portfolio, not affiliated with any
          streaming service.
        </p>
      </footer>
    </section>
  );
}
