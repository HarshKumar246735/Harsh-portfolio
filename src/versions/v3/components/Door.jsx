"use client";

import Image from "next/image";
import gsap from "gsap";
import { ABOUT, DOOR, NUMBERS, PORTRAIT } from "../content";
import base from "../base.module.css";
import styles from "../door.module.css";
import { Label, Marked, Signature } from "./Text";
import useScene from "./useScene";

/* Plays the door, in parts of its own length:
   the blue sheet shrinks into an arch while the numbers count up (0 - 1.4), its
   two leaves open on About (2 - 3), which grows to the full screen and is read
   (3 - 6), and then all of it runs backwards (6 - 8).
   "--k" is how far a layer is between full screen and arch (see the styles). */
function direct(section) {
  const find = gsap.utils.selector(section);
  const counters = find("[data-count]");
  const finals = counters.map(({ textContent }) => textContent);
  const count = { part: 0 };

  /* Not part of the film: a film at its start has not drawn anything yet. */
  gsap.set(find("[data-page]"), { "--k": 1, autoAlpha: 0 });
  gsap.set(find("[data-leaves]"), { autoAlpha: 0 });

  const film = gsap.timeline({ paused: true, defaults: { ease: "none", duration: 0.4 } });
  film
    /* The sheet becomes the door. */
    .fromTo(
      find("[data-sheet]"),
      { "--k": 0 },
      { "--k": 1, duration: 1.2, ease: "power1.inOut" },
      0.1
    )
    .from(find("[data-dawn]"), { opacity: 0, duration: 0.7 }, 0.8)
    .from(find("[data-number]"), { opacity: 0, stagger: 0.06 }, 0.72)
    .to(
      count,
      {
        part: 1,
        duration: 0.7,
        ease: "power1.out",
        onUpdate: () =>
          counters.forEach((counter) => {
            const { count: value, decimals } = counter.dataset;
            counter.textContent = (value * count.part).toFixed(decimals);
          }),
      },
      0.72
    )
    .from(find("[data-line]"), { strokeDashoffset: 1, duration: 0.5 }, 1.05)
    .from(find("[data-hint]"), { opacity: 0, duration: 0.2 }, 1.4)
    /* It opens. */
    .to(find("[data-hint], [data-why]"), { opacity: 0, duration: 0.25 }, 1.8)
    .to(find("[data-leaves]"), { autoAlpha: 1, duration: 0.12 }, 1.95)
    .set(find("[data-sheet]"), { visibility: "hidden" }, 2.08)
    .set(find("[data-page]"), { autoAlpha: 1 }, 2.08)
    .to(find("[data-number]"), { opacity: 0, duration: 0.35 }, 2.15)
    .to(find("[data-leaf='left']"), { rotationY: -112, duration: 0.75, ease: "power1.in" }, 2.1)
    .to(find("[data-leaf='right']"), { rotationY: 112, duration: 0.75, ease: "power1.in" }, 2.1)
    .to(find("[data-leaves]"), { autoAlpha: 0, duration: 0.15 }, 2.75)
    .to(find("[data-light]"), { opacity: 0, duration: 1 }, 2.55)
    .to(find("[data-page]"), { "--k": 0, duration: 0.9, ease: "power1.inOut" }, 2.8)
    /* About is read. */
    .from(find("[data-word]"), { opacity: 0.16, duration: 0.25, stagger: 0.055 }, 3.35)
    .from(find("[data-more]"), { opacity: 0, y: 26, duration: 0.35, stagger: 0.1 }, 4.35)
    /* And it closes again. */
    .to(find("[data-page]"), { "--k": 1, duration: 0.8, ease: "power1.inOut" }, 6)
    .to(find("[data-leaves]"), { autoAlpha: 1, duration: 0.15 }, 6.75)
    .to(find("[data-leaf]"), { rotationY: 0, duration: 0.6, ease: "power1.out" }, 6.75)
    .set(find("[data-page]"), { autoAlpha: 0 }, 7.4)
    .to(find("[data-leaves]"), { autoAlpha: 0, duration: 0.45 }, 7.5);

  return {
    draw: (progress) => film.progress(progress),
    stop: () =>
      counters.forEach((counter, index) => {
        counter.textContent = finals[index];
      }),
  };
}

/* From each number to the door. */
const LINES = ["M0 1h52l46 56", "M100 1H48L2 57", "M0 59h52L98 3", "M100 59H48L2 3"];

function Number({ value, decimals = 0, text, index }) {
  const counts = typeof value === "number";
  return (
    <li data-number="" className={styles.number}>
      <strong>
        {counts ? (
          <>
            <span aria-hidden="true" data-count={value} data-decimals={decimals}>
              {value.toFixed(decimals)}
            </span>
            <span className={base.hidden}>{value.toFixed(decimals)}</span>
          </>
        ) : (
          value
        )}
      </strong>
      <span>{text}</span>
      <svg viewBox="0 0 100 60" aria-hidden="true" preserveAspectRatio="none">
        <path data-line="" d={LINES[index]} pathLength="1" />
      </svg>
    </li>
  );
}

/* The headline of About, word by word. Words between *stars* are in color. */
function Words({ children }) {
  return children.split("*").flatMap((part, index) =>
    part.split(/(\s+)/).map((word, place) => {
      if (!word.trim()) return word;
      const Tag = index % 2 ? "em" : "span";
      return (
        <Tag key={`${index}-${place}`} data-word="">
          {word}
        </Tag>
      );
    })
  );
}

export default function Door() {
  const section = useScene(direct);
  return (
    <section ref={section} id="about" className={`${base.section} ${styles.about}`}>
      <div className={`${base.stage} ${styles.stage}`}>
        <div data-sheet="" className={styles.sheet}>
          <span data-dawn="" className={styles.dawn} />
          <div data-why="" className={styles.why}>
            <Label>{DOOR.label}</Label>
            <h2>{DOOR.title}</h2>
            <p>{DOOR.text}</p>
            <Signature />
          </div>
        </div>

        <ul className={styles.numbers}>
          {NUMBERS.map((number, index) => (
            <Number key={number.text} {...number} index={index} />
          ))}
        </ul>
        <p data-hint="" aria-hidden="true" className={styles.hint}>
          Scroll to open the door
        </p>

        <div data-page="" className={styles.page}>
          <div className={styles.portrait}>
            <Image {...PORTRAIT} alt="" sizes="(min-width: 56rem) 40vw, 70vw" />
          </div>
          <div className={styles.story}>
            <Label className={styles.rule}>About me</Label>
            <h2>
              <Words>{ABOUT.title}</Words>
            </h2>
            <p data-more="">
              <Marked>{ABOUT.text}</Marked>
            </p>
            <ul className={styles.facts}>
              {ABOUT.facts.map(({ title, text }) => (
                <li key={title} data-more="">
                  <strong>{title}</strong>
                  <span>{text}</span>
                </li>
              ))}
            </ul>
          </div>
          <span data-light="" aria-hidden="true" className={styles.light} />
        </div>

        <div data-leaves="" aria-hidden="true" className={styles.leaves}>
          <span data-leaf="left" />
          <span data-leaf="right" />
        </div>
      </div>
      {/* Where "About" in the menu leads: the door is open and all is read. */}
      <span id="me" className={styles.anchor} />
    </section>
  );
}
