import { LINKS, PROJECTS } from "@/shared/data/portfolio";
import { NAME, RESUME, SKILLS, STATS } from "../content";
import styles from "../series.module.css";
import SectionTitle from "./SectionTitle";

export default function Story() {
  const { education, work, certificate } = RESUME;
  return (
    <section id="story" className={styles.section}>
      <SectionTitle kicker="The screenplay">The Full Story</SectionTitle>
      <div className={styles.story}>
        <article className={styles.script} data-reveal="">
          <header>
            <div>
              <small>Starring</small>
              <h3>{NAME.full}</h3>
            </div>
            <p>
              <a href={LINKS.email}>{LINKS.email.replace("mailto:", "")}</a>
              <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn ↗
              </a>
              <a href={LINKS.github} target="_blank" rel="noopener noreferrer">
                GitHub ↗
              </a>
            </p>
          </header>

          <div className={styles.scriptMain}>
            <h4>Education</h4>
            {education.map(({ title, date, text }) => (
              <div key={title} className={styles.entry}>
                <strong>{title}</strong>
                <span>{date}</span>
                <p>{text}</p>
              </div>
            ))}
            <h4>Experience</h4>
            <div className={styles.entry}>
              <strong>{work.title}</strong>
              <span>{work.date}</span>
              <p>{work.text}</p>
            </div>
            <h4>Projects</h4>
            {PROJECTS.map(({ id, title, subtitle, tech }) => (
              <div key={id} className={styles.entry}>
                <strong>{title}</strong>
                <span>{subtitle}</span>
                <p>{tech.join(", ")}</p>
              </div>
            ))}
          </div>

          <div className={styles.scriptSide}>
            <h4>Skills</h4>
            {SKILLS.map(({ id, name, items }) => (
              <p key={id}>
                <strong>{name}:</strong> {items.map((item) => item.name).join(", ")}
              </p>
            ))}
            <h4>Certification</h4>
            <p>
              <strong>{certificate.title}:</strong> {certificate.text}
            </p>
          </div>
        </article>

        <aside className={styles.storyAside} data-reveal="" style={{ "--i": 2 }}>
          <p className={styles.quote}>Every episode, on one page.</p>
          <p>Education, experience, projects and skills. Read it here, or take a copy with you.</p>
          <a
            href={LINKS.resume}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.primary}
          >
            <span aria-hidden="true">▶</span> View Resume
          </a>
          <a href={LINKS.resume} download className={styles.secondary}>
            Download Resume
          </a>
          <dl>
            {STATS.map(({ value, label }) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </section>
  );
}
