"use client";

import { useState } from "react";
import { STEP_NAMES, STORIED } from "../content";
import base from "../base.module.css";
import mockups from "../mockups.module.css";
import styles from "../projects.module.css";
import MOCKUPS from "./Mockups";
import { Arrow, Label } from "./Text";
import useScene, { scrollToPart, useLive } from "./useScene";

const STEPS = STEP_NAMES.length;
const TOTAL = STORIED.length * STEPS;

/* Counts through every step of every project; CSS does the moving. */
const direct = (_section, showStep) => ({
  draw: (progress) => showStep(Math.min(TOTAL - 1, Math.floor(progress * TOTAL))),
});

const place = (index, current) =>
  index === current ? "now" : index < current ? "before" : "after";

function Story({ project, state, step }) {
  const { title, type, line, steps, tech, source, demo } = project;
  return (
    <div className={styles.story} data-state={state}>
      <p className={styles.kind}>{type.toLowerCase()}</p>
      <h3>{title}</h3>
      <p className={styles.line}>{line}</p>
      <ol className={styles.steps}>
        {steps.map((text, index) => (
          <li key={text} data-state={place(index, step)}>
            <strong>{STEP_NAMES[index]}</strong>
            {text}
          </li>
        ))}
      </ol>
      <div aria-hidden="true" className={styles.dashes}>
        {steps.map((text, index) => (
          <span key={text} data-done={index <= step || undefined} />
        ))}
      </div>
      <p className={styles.tech}>{tech.slice(0, 6).join(" · ")}</p>
      <div className={styles.actions}>
        <a href={demo} target="_blank" rel="noopener noreferrer" aria-label={`Open ${title} live`}>
          Open live site
          <span>
            <Arrow out />
          </span>
        </a>
        <a href={source} target="_blank" rel="noopener noreferrer" aria-label={`${title} on GitHub`}>
          GitHub
        </a>
      </div>
    </div>
  );
}

export default function Projects() {
  const [at, setAt] = useState(0);
  const section = useScene(direct, setAt);
  const live = useLive();
  const current = Math.floor(at / STEPS);

  return (
    <section
      ref={section}
      id="projects"
      data-dome=""
      data-covered=""
      aria-labelledby="projects-title"
      className={`${base.section} ${base.dome} ${styles.projects}`}
      style={{ "--steps": TOTAL }}
    >
      <div className={`${base.stage} ${styles.stage}`}>
        <h2 id="projects-title" className={base.hidden}>
          Inside the projects
        </h2>
        <Label className={styles.label}>Inside the projects</Label>
        <ul className={styles.list}>
          {STORIED.map((project, index) => {
            const state = place(index, current);
            /* All steps are drawn on a plain page. */
            const step = !live || index < current ? STEPS - 1 : index > current ? 0 : at % STEPS;
            const Mockup = MOCKUPS[project.id];
            return (
              <li key={project.id} className={styles.project} inert={live && index !== current}>
                <Story project={project} state={state} step={step} />
                <div className={styles.window} data-state={state}>
                  <p>
                    <i /> <i /> <i />
                    <span>{project.title.toLowerCase()} · illustration</span>
                  </p>
                  <div
                    className={`${styles.drawing} ${mockups.drawing}`}
                    data-step={step}
                    aria-hidden="true"
                  >
                    <Mockup />
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
        <nav aria-label="Projects" className={styles.index}>
          {STORIED.map(({ id, title }, index) => (
            <button
              key={id}
              type="button"
              aria-current={index === current ? "true" : undefined}
              onClick={() => scrollToPart(section.current, (index * STEPS + 0.4) / TOTAL)}
            >
              <span>0{index + 1}</span> {title}
            </button>
          ))}
        </nav>
      </div>
    </section>
  );
}
