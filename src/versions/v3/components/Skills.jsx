"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { SKILL_GROUPS, SKILLS } from "../content";
import base from "../base.module.css";
import styles from "../skills.module.css";
import dropBalls from "./balls";
import { Label } from "./Text";
import useScene, { useLive } from "./useScene";

/* Longer names need a bigger ball, to stay readable. */
const sizeOf = ({ length }) => (length < 5 ? 0.84 : length < 9 ? 1 : 1.16);

export default function Skills() {
  const section = useScene();
  const box = useRef(null);
  const live = useLive();

  useEffect(() => {
    if (!live) return;
    return dropBalls(box.current, [...box.current.children]);
  }, [live]);

  return (
    <section
      ref={section}
      id="skills"
      data-dome=""
      data-covered=""
      aria-labelledby="skills-title"
      className={`${base.section} ${base.dome} ${styles.skills}`}
    >
      <div className={`${base.stage} ${styles.stage}`}>
        <div className={styles.head}>
          <div>
            <Label>Skills</Label>
            <h2 id="skills-title">
              Pick up <em>my stack</em>
            </h2>
          </div>
          <ul className={styles.legend}>
            {SKILL_GROUPS.map(({ id, name }) => (
              <li key={id} data-group={id}>
                {name}
              </li>
            ))}
            <li className={styles.hint}>Push them, or pick one up</li>
          </ul>
        </div>
        <ul ref={box} className={styles.box}>
          {SKILLS.map(({ name, group, logo }) => (
            <li key={name} data-ball="" data-group={group} style={{ "--size": sizeOf(name) }}>
              {logo && (
                <Image
                  src={`/v2/tech/${logo.file}.svg`}
                  alt=""
                  width={64}
                  height={64}
                  data-ink={logo.ink}
                />
              )}
              {name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
