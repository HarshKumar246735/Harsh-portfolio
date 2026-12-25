"use client";

import { NAME, PICKS } from "../content";
import styles from "../series.module.css";
import Picture from "./Picture";
import Row from "./Row";
import SectionTitle from "./SectionTitle";
import useSeries from "./useSeries";

export default function TopPicks() {
  const { openProject } = useSeries();
  return (
    <section id="picks" className={styles.section}>
      <SectionTitle kicker={`Top ${PICKS.length} in this portfolio`}>
        {NAME.first}&apos;s Top Picks
      </SectionTitle>
      <Row label="Top picks" className={styles.picks}>
        {PICKS.map(({ title, label, text, tone, image, project }, index) => (
          <li key={title} data-reveal="" style={{ "--i": index }}>
            <span className={styles.rank} aria-hidden="true">
              {index + 1}
            </span>
            <div data-tone={tone} className={styles.pick}>
              <small>{label}</small>
              <Picture src={image} sizes="200px" />
              <h3>
                {project ? (
                  <button
                    type="button"
                    data-play=""
                    className={styles.cover}
                    onClick={() => openProject(project)}
                  >
                    {title}
                  </button>
                ) : (
                  title
                )}
              </h3>
              <p>{text}</p>
            </div>
          </li>
        ))}
      </Row>
    </section>
  );
}
