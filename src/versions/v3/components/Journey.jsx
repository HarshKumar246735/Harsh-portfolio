"use client";

import { useState } from "react";
import { JOURNEY } from "../content";
import base from "../base.module.css";
import styles from "../journey.module.css";
import { Label } from "./Text";
import useScene, { restOnSteps } from "./useScene";

const SWEEP = 270; /* degrees of the dial, open at the bottom */
const R = 130;
const LAST = JOURNEY.length - 1;
const angleOf = (index) => (index / LAST - 0.5) * SWEEP;

/* Turns the hand and fills the ring up to it. */
function direct(section, showing) {
  const hand = section.querySelector("[data-hand]");
  const ring = section.querySelector("[data-ring]");
  const turn = (part) => {
    hand.setAttribute("transform", `rotate(${(part - 0.5) * SWEEP})`);
    ring.setAttribute("stroke-dasharray", `${part * SWEEP} 360`);
  };
  return {
    draw(progress) {
      const at = restOnSteps(progress, JOURNEY.length, 0.55);
      turn(at / LAST);
      showing(Math.round(at));
    },
    stop: () => turn(0),
  };
}

function Dial({ now }) {
  return (
    <div aria-hidden="true" className={styles.dial}>
      <svg viewBox="-200 -190 400 350">
        {/* Circles start at three o'clock, the dial at the lower left. */}
        <g transform="rotate(135)" fill="none">
          <circle r={R} pathLength="360" strokeDasharray={`${SWEEP} 360`} className={styles.rim} />
          <circle data-ring="" r={R} pathLength="360" strokeDasharray="0 360" className={styles.ring} />
        </g>
        {Array.from({ length: 41 }, (_, index) => (
          <line
            key={index}
            y1={-R - 16}
            y2={-R - (index % 10 ? 21 : 28)}
            transform={`rotate(${(index / 40 - 0.5) * SWEEP})`}
            className={index % 10 ? styles.minor : styles.major}
          />
        ))}
        {JOURNEY.map(({ tick }, index) => {
          const angle = (angleOf(index) * Math.PI) / 180;
          return (
            <g key={tick}>
              <circle
                r="4.5"
                cy={-R}
                transform={`rotate(${angleOf(index)})`}
                className={styles.stop}
                data-past={index <= now || undefined}
              />
              <text
                x={(Math.sin(angle) * (R + 46)).toFixed(1)}
                y={(-Math.cos(angle) * (R + 42) + 4).toFixed(1)}
                textAnchor="middle"
              >
                {tick}
              </text>
            </g>
          );
        })}
        <g data-hand="" transform={`rotate(${-SWEEP / 2})`} className={styles.hand}>
          <line y1={-R} y2={-R + 40} />
          <circle cy={-R} r="8" />
        </g>
      </svg>
      <p key={now} className={styles.big}>
        {JOURNEY[now].big}
      </p>
    </div>
  );
}

export default function Journey() {
  const [now, setNow] = useState(0);
  const section = useScene(direct, setNow);
  return (
    <section
      ref={section}
      id="experience"
      data-dome=""
      data-covered=""
      aria-labelledby="journey-title"
      className={`${base.section} ${base.dome} ${styles.journey}`}
      style={{ "--count": JOURNEY.length }}
    >
      <div className={`${base.stage} ${styles.stage}`}>
        <Dial now={now} />
        <div className={styles.side}>
          <Label className={styles.rule}>Journey</Label>
          <h2 id="journey-title">
            From proofs <em>to products</em>
          </h2>
          <ol className={styles.entries}>
            {JOURNEY.map(({ big, title, place, text }, index) => (
              <li key={title} data-state={index === now ? "now" : index < now ? "before" : "after"}>
                <span className={styles.when}>{big}</span>
                <h3>{title}</h3>
                <p className={styles.place}>{place}</p>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
