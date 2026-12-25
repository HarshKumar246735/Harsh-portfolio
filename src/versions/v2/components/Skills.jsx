"use client";

import { SKILLS } from "../content";
import styles from "../series.module.css";
import Picture from "./Picture";
import SectionTitle from "./SectionTitle";
import useTabs from "./useTabs";

/* Pointing at a genre is enough to open it, but only where the list is a column.
   As a row it scrolls, which would move other genres under the pointer. */
const listStandsStill = () => window.matchMedia("(min-width: 52rem)").matches;

export default function Skills() {
  const tabs = useTabs(SKILLS.length);
  const { name, note, tone, items } = SKILLS[tabs.active];

  return (
    <section id="skills" className={styles.section}>
      <SectionTitle kicker="Genres" note="Under each skill: the projects and work where I used it.">
        My Skill Universe
      </SectionTitle>
      <div className={styles.skills} data-reveal="">
        <div {...tabs.list} aria-label="Skill genres" className={styles.genres}>
          {SKILLS.map((genre, index) => (
            <button
              key={genre.id}
              {...tabs.tab(index)}
              data-tone={genre.tone}
              onPointerEnter={(event) =>
                event.pointerType === "mouse" && listStandsStill() && tabs.setActive(index)
              }
            >
              <strong>{genre.name}</strong>
              <span>
                {genre.items.length} skills · {genre.note}
              </span>
            </button>
          ))}
        </div>
        <div {...tabs.panel} className={styles.genre}>
          <p>
            <strong>{name}</strong>: {note}
          </p>
          <ul key={name} data-tone={tone}>
            {items.map((skill, index) => (
              <li key={skill.name} style={{ "--i": index }}>
                <Picture src={skill.image} />
                <strong>{skill.name}</strong>
                {skill.used && <span>{skill.used.join(" · ")}</span>}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
