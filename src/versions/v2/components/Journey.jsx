"use client";

import { SEASONS } from "../content";
import styles from "../series.module.css";
import Picture from "./Picture";
import SectionTitle from "./SectionTitle";
import useSeries from "./useSeries";
import useTabs from "./useTabs";

const two = (number) => String(number).padStart(2, "0");

function Episode({ season, number, episode }) {
  const { openProject } = useSeries();
  const { title, meta, text, tags, tone, image, project, href } = episode;
  return (
    <li data-tone={tone} className={styles.episode} style={{ "--i": number - 1 }}>
      <div className={styles.episodeTop}>
        <small>
          S{two(season)} · Episode {two(number)}
        </small>
        <Picture src={image} sizes="240px" />
        <h4>
          {/* The link or button covers the whole card (see .cover). */}
          {project ? (
            <button
              type="button"
              data-play=""
              className={styles.cover}
              onClick={() => openProject(project)}
            >
              {title}
            </button>
          ) : href ? (
            <a href={href} data-play="" className={styles.cover}>
              {title}
            </a>
          ) : (
            title
          )}
        </h4>
      </div>
      <div className={styles.episodeBody}>
        <small>{meta}</small>
        <p>{text}</p>
        <ul className={styles.tags}>
          {tags.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      </div>
    </li>
  );
}

export default function Journey() {
  const tabs = useTabs(SEASONS.length, SEASONS.length - 2);
  const season = SEASONS[tabs.active];
  const number = tabs.active + 1;

  return (
    <section id="experience" className={styles.section}>
      <SectionTitle
        kicker={`${SEASONS.length} seasons`}
        note="Every stage of the resume, told as a season. Select one to see its episodes."
      >
        My Journey
      </SectionTitle>
      <div data-reveal="">
        <div {...tabs.list} aria-label="Seasons" className={styles.seasons}>
          {SEASONS.map(({ name }, index) => (
            <button key={name} {...tabs.tab(index)}>
              <small>Season {two(index + 1)}</small>
              {name}
            </button>
          ))}
        </div>
        <div key={season.name} {...tabs.panel} className={styles.season}>
          <h3>
            <span>S{two(number)}</span> {season.name} <small>{season.date}</small>
          </h3>
          <p>{season.text}</p>
          <ul className={styles.episodes}>
            {season.episodes.map((episode, index) => (
              <Episode
                key={episode.title}
                season={number}
                number={index + 1}
                episode={episode}
              />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
