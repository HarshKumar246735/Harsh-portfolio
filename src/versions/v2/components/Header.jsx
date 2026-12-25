"use client";

import { useEffect, useRef, useState } from "react";
import { NAME, PROFILES, SECTIONS } from "../content";
import styles from "../series.module.css";
import { ProfileFace } from "./Opening";
import useSeries from "./useSeries";

export function Brand() {
  return (
    <span className={styles.brand}>
      <b>{NAME.first[0]}</b> Series
    </span>
  );
}

/* The id of the section crossing the middle of the screen. */
function useCurrentSection() {
  const [current, setCurrent] = useState("home");
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach(
          ({ isIntersecting, target }) => isIntersecting && setCurrent(target.id)
        ),
      { rootMargin: "-50% 0px -50% 0px" }
    );
    document.querySelectorAll("main section[id]").forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);
  return current;
}

/* Closes a menu on Escape, and on a press or focus outside of it. */
function useDismiss(open, close) {
  const box = useRef(null);
  useEffect(() => {
    if (!open) return;
    const menu = box.current;
    const outside = ({ target }) => !menu.contains(target) && close();
    const escape = ({ key }) => {
      if (key !== "Escape") return;
      close();
      menu.querySelector("button").focus();
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open, close]);
  return box;
}

export default function Header() {
  const { profile, watchAs } = useSeries();
  const current = useCurrentSection();
  /* One menu at a time: "links" on small screens, or "profiles". */
  const [menu, setMenu] = useState(null);
  const [close] = useState(() => () => setMenu(null));
  const box = useDismiss(menu !== null, close);
  const toggle = (name) => setMenu(menu === name ? null : name);

  const links = [
    { id: "home", label: "Home" },
    ...profile.order.map((id) => ({ id, label: SECTIONS[id].nav })),
  ];

  return (
    <header ref={box} className={styles.header}>
      <a href="#home" aria-label="Home">
        <Brand />
      </a>
      <button
        type="button"
        className={styles.menuButton}
        aria-expanded={menu === "links"}
        aria-controls="series-links"
        onClick={() => toggle("links")}
      >
        Browse
      </button>
      <nav
        id="series-links"
        aria-label="Main"
        className={styles.links}
        data-open={menu === "links" ? "" : undefined}
      >
        {links.map(({ id, label }) => (
          <a
            key={id}
            href={`#${id}`}
            aria-current={current === id ? "true" : undefined}
            onClick={close}
          >
            {label}
          </a>
        ))}
      </nav>

      <a href="#contact" className={styles.build}>
        Let&apos;s build
      </a>
      <button
        type="button"
        className={styles.avatar}
        aria-expanded={menu === "profiles"}
        aria-controls="series-profiles"
        aria-label={`Watching as ${profile.name}. Change profile`}
        onClick={() => toggle("profiles")}
      >
        <ProfileFace profile={profile} />
      </button>
      <div
        id="series-profiles"
        className={styles.switcher}
        data-open={menu === "profiles" ? "" : undefined}
      >
        <p>Who&apos;s watching?</p>
        {PROFILES.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-current={item.id === profile.id ? "true" : undefined}
            onClick={() => {
              close();
              watchAs(item.id, { announce: true });
            }}
          >
            <ProfileFace profile={item} />
            <span>
              <strong>{item.name}</strong>
              {item.text}
            </span>
          </button>
        ))}
      </div>
    </header>
  );
}
