"use client";

import { useState } from "react";
import gsap from "gsap";
import { SCREENINGS } from "../content";
import base from "../base.module.css";
import styles from "../theatre.module.css";
import Screen from "./Screen";
import { Arrow, Label } from "./Text";
import useScene, { restOnSteps } from "./useScene";

const TURN = 34; /* degrees the screens beside the middle one are turned */
const GAP = 0.03;
const HALF = Math.cos((TURN * Math.PI) / 180) / 2;
const DEPTH = Math.sin((TURN * Math.PI) / 180) / 2;

/* Places a screen that is "away" screens from the middle. Distances are in
   screen widths. */
function place(card, away) {
  const side = Math.sign(away);
  const near = Math.min(1, Math.abs(away));
  const far = Math.max(0, Math.abs(away) - 1);
  const x = side * (near * (0.5 + GAP + HALF) + far * 0.86);
  const z = near * DEPTH + far * 0.62;
  card.style.transform = `translateX(${x * 100}%) translateZ(calc(var(--width) * ${z})) rotateY(${-side * near * TURN}deg)`;
  card.style.setProperty("--dim", (near * 0.62).toFixed(3));
  card.style.visibility = Math.abs(away) < 1.9 ? "visible" : "hidden";
}

function direct(section, showing) {
  const cards = gsap.utils.toArray("[data-card]", section);
  return {
    draw(progress) {
      const at = restOnSteps(progress, cards.length);
      cards.forEach((card, index) => place(card, index - at));
      showing(Math.round(at));
    },
    stop() {
      cards.forEach((card) => card.removeAttribute("style"));
    },
  };
}

const two = (number) => String(number).padStart(2, "0");

function Caption({ screening, as: Tag, className }) {
  const { kind, title, text, link } = screening;
  const outside = link.href.startsWith("http");
  return (
    <Tag className={`${styles.caption} ${className}`}>
      <div>
        <p className={styles.kind}>{kind}</p>
        <h3>{title}</h3>
      </div>
      <p>{text}</p>
      <a
        href={link.href}
        {...(outside && { target: "_blank", rel: "noopener noreferrer" })}
        className={styles.open}
        aria-label={`${link.label}: ${title}`}
      >
        {link.label} <Arrow out />
      </a>
    </Tag>
  );
}

export default function Theatre() {
  const [now, setNow] = useState(0);
  const section = useScene(direct, setNow);
  return (
    <section
      ref={section}
      id="work"
      data-covered=""
      aria-labelledby="work-title"
      className={`${base.section} ${styles.work}`}
      style={{ "--count": SCREENINGS.length }}
    >
      <div className={`${base.stage} ${styles.stage}`}>
        <h2 id="work-title" className={base.hidden}>
          Selected work
        </h2>
        <Label className={styles.label}>Selected work</Label>
        <p aria-hidden="true" className={styles.screening}>
          <span /> Now screening
        </p>
        <p aria-hidden="true" className={styles.counter}>
          <strong>{two(now + 1)}</strong> / {two(SCREENINGS.length)}
        </p>

        <div className={styles.floor} />
        <div className={styles.hall}>
          <ul className={styles.row}>
            {SCREENINGS.map((screening, index) => (
              <li key={screening.id} data-card="" className={styles.card}>
                <div className={styles.screen}>
                  <Screen id={screening.id} sizes="(min-width: 64rem) 50vw, 80vw" eager={index < 2} />
                </div>
                <div aria-hidden="true" className={styles.mirror}>
                  <Screen id={screening.id} sizes="(min-width: 64rem) 50vw, 80vw" />
                </div>
                <Caption screening={screening} as="div" className={styles.under} />
              </li>
            ))}
          </ul>
        </div>
        <Caption key={now} screening={SCREENINGS[now]} as="div" className={styles.current} />
      </div>
    </section>
  );
}
