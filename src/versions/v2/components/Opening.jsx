"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { NAME, PORTRAIT, PROFILES, ROLE } from "../content";
import styles from "../series.module.css";
import useSeries from "./useSeries";

const LETTERS = [...NAME.first.toUpperCase()];

/* The title sequence. Letters arrive out of focus and far apart, then the name
   makes room for the portrait. Only transforms, opacity and blur move. */
function playTitles(scope, onReady) {
  const find = gsap.utils.selector(scope);
  const middle = (LETTERS.length - 1) / 2;
  return gsap
    .timeline({ defaults: { ease: "power3.out" }, onComplete: onReady })
    .fromTo(find("[data-t=original]"), { opacity: 0 }, { opacity: 1, duration: 0.5 })
    .to(find("[data-t=original]"), { opacity: 0, duration: 0.35 }, "+=0.6")
    .fromTo(
      find("[data-t=letter]"),
      { opacity: 0, scale: 1.7, x: (index) => (index - middle) * 70, filter: "blur(26px)" },
      { opacity: 1, scale: 1, x: 0, filter: "blur(0px)", duration: 1.1, stagger: 0.035 },
      "-=0.1"
    )
    .fromTo(
      find("[data-t=glow]"),
      { opacity: 0, scale: 0.4 },
      { opacity: 1, scale: 1, duration: 1.4 },
      "<0.2"
    )
    .fromTo(find("[data-t=series]"), { opacity: 0 }, { opacity: 1, duration: 0.5 }, "-=0.6")
    .fromTo(
      find("[data-t=title]"),
      { yPercent: 130 },
      { yPercent: 0, duration: 1, ease: "power3.inOut" },
      "+=0.25"
    )
    .fromTo(
      find("[data-t=portrait]"),
      { opacity: 0, y: 60, filter: "blur(16px)" },
      { opacity: 1, y: 0, filter: "blur(0px)", duration: 1 },
      "<0.35"
    )
    .fromTo(find("[data-t=role]"), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.5 }, "-=0.35")
    .fromTo(
      find("[data-t=play]"),
      { opacity: 0, scale: 0.8 },
      { opacity: 1, scale: 1, duration: 0.5, ease: "back.out(2)" },
      "-=0.2"
    );
}

function Titles({ onPlay }) {
  const scope = useRef(null);
  const play = useRef(null);

  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timeline = playTitles(scope.current, () =>
      play.current?.focus({ preventScroll: true })
    );
    if (still) timeline.progress(1);
    return () => timeline.revert();
  }, []);

  return (
    <div ref={scope} className={styles.titles}>
      <p data-t="original" className={styles.original}>
        A {NAME.full} original
      </p>
      <div data-t="glow" className={styles.titleGlow} />
      <div data-t="title" className={styles.titleBlock}>
        <p className={styles.titleName} aria-label={NAME.first}>
          {LETTERS.map((letter, index) => (
            <span key={index} data-t="letter" aria-hidden="true">
              {letter}
            </span>
          ))}
        </p>
        <p data-t="series" className={styles.theSeries}>
          The Series
        </p>
      </div>
      <div data-t="portrait" className={styles.titlePortrait}>
        <Image {...PORTRAIT} alt="" sizes="(min-width: 48rem) 460px, 80vw" loading="eager" />
      </div>
      <div className={styles.titleFoot}>
        <p data-t="role" className={styles.role}>
          {ROLE.join(" • ")}
        </p>
        <button ref={play} data-t="play" type="button" className={styles.playPill} onClick={onPlay}>
          <span aria-hidden="true">▶</span> Play
        </button>
      </div>
    </div>
  );
}

export function ProfileFace({ profile, sizes = "160px" }) {
  return (
    <span className={styles.face} data-profile={profile.id} aria-hidden="true">
      {profile.mark ?? <Image src={PORTRAIT.src} alt="" fill sizes={sizes} />}
    </span>
  );
}

function Profiles() {
  const { watchAs } = useSeries();
  const heading = useRef(null);

  useEffect(() => heading.current.focus({ preventScroll: true }), []);

  return (
    <div className={styles.profiles}>
      <h2 ref={heading} tabIndex={-1}>
        Who&apos;s watching?
      </h2>
      <ul>
        {PROFILES.map((profile, index) => (
          <li key={profile.id} style={{ "--i": index }}>
            <button type="button" data-play="" onClick={() => watchAs(profile.id)}>
              <ProfileFace profile={profile} sizes="320px" />
              {index === 0 && <span className={styles.mainTag}>Main</span>}
              <strong>{profile.name}</strong>
              <span>{profile.text}</span>
            </button>
          </li>
        ))}
      </ul>
      <p>Every profile watches the same true story. It only changes what plays first.</p>
    </div>
  );
}

/* Covers the page until somebody presses play and picks a profile. */
export default function Opening({ scene, setScene }) {
  const { profile, watchAs } = useSeries();
  const open = scene !== "page";
  const playing = scene === "intro" || scene === "profiles";

  /* Nothing has the focus while the titles play, so Escape is heard anywhere. */
  useEffect(() => {
    if (!playing) return;
    const onKeyDown = ({ key }) => key === "Escape" && watchAs(profile.id);
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [playing, profile, watchAs]);

  return (
    <div
      data-opening=""
      data-open={open ? "" : undefined}
      role="dialog"
      aria-modal="true"
      aria-label="Opening"
      className={styles.opening}
    >
      {scene === "intro" && <Titles onPlay={() => setScene("profiles")} />}
      {scene === "profiles" && <Profiles />}
      {playing && (
        <button type="button" className={styles.skip} onClick={() => watchAs(profile.id)}>
          Skip intro
        </button>
      )}
    </div>
  );
}
