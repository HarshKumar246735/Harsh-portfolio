import Image from "next/image";
import { ABOUT, NAME, PORTRAIT } from "../content";
import styles from "../series.module.css";
import SectionTitle from "./SectionTitle";

export default function About() {
  return (
    <section id="about" className={styles.section}>
      <SectionTitle kicker="The pilot">About Me</SectionTitle>
      <div className={styles.about}>
        <figure data-reveal="" className={styles.aboutPhoto}>
          <Image {...PORTRAIT} alt={NAME.full} sizes="(min-width: 48rem) 420px, 90vw" />
          <figcaption>
            <span>
              <small>Starring</small>
              {NAME.full}
            </span>
            <em>S01–S05</em>
          </figcaption>
        </figure>
        <div data-reveal="" style={{ "--i": 2 }}>
          <blockquote>
            <p className={styles.quote}>“{ABOUT.quote}”</p>
            <footer>{NAME.full}</footer>
          </blockquote>
          <dl className={styles.facts}>
            {ABOUT.facts.map(({ label, value, text }) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>
                  <strong>{value}</strong>
                  {text}
                </dd>
              </div>
            ))}
          </dl>
          <h3 className={styles.smallTitle}>Interests</h3>
          <ul className={styles.tags}>
            {ABOUT.interests.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
