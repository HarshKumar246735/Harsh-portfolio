"use client";

import { useEffect, useRef } from "react";
import ProjectPreview from "@/shared/components/ProjectPreview";
import { posterOf } from "../content";
import styles from "../series.module.css";

function Details({ project }) {
  const { title, subtitle, text, problem, features, architecture, role, tech, demo, source } =
    project;
  return (
    <>
      <ProjectPreview project={project} className={styles.preview} />
      <div className={styles.details}>
        <div>
          <h2 id="project-title">{title}</h2>
          <p className={styles.detailsLead}>{subtitle}</p>
          <div className={styles.actions}>
            {demo && (
              <a href={demo} target="_blank" rel="noopener noreferrer" className={styles.primary}>
                <span aria-hidden="true">▶</span> Live Project
              </a>
            )}
            <a href={source} target="_blank" rel="noopener noreferrer" className={styles.secondary}>
              GitHub ↗
            </a>
          </div>
          <p>{text}</p>
          <h3>The plot</h3>
          <p>{problem}</p>
          <h3>Key scenes</h3>
          <ul>
            {features.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div>
          <h3>Behind the scenes</h3>
          <ul>
            {architecture.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <h3>My role</h3>
          <p>{role}</p>
          <h3>Tech</h3>
          <ul className={styles.tags}>
            {tech.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}

/* A project's page, with its real site running at the top. */
export default function ProjectDialog({ project, onClose }) {
  const dialog = useRef(null);
  const id = project?.id;

  useEffect(() => {
    if (!id) return;
    const element = dialog.current;
    element.showModal();
    element.scrollTop = 0;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = "";
      element.close();
    };
  }, [id]);

  return (
    <dialog
      ref={dialog}
      aria-labelledby="project-title"
      className={styles.dialog}
      data-tone={project && posterOf(project).tone}
      onCancel={(event) => {
        /* Closed by React, so that the page and the dialog agree. */
        event.preventDefault();
        onClose();
      }}
      onClose={(event) => !event.currentTarget.open && onClose()}
      onClick={(event) => event.target === event.currentTarget && onClose()}
    >
      {project && (
        <div className={styles.dialogBox}>
          <button type="button" className={styles.close} onClick={onClose} aria-label="Close">
            ✕
          </button>
          <Details project={project} />
        </div>
      )}
    </dialog>
  );
}
