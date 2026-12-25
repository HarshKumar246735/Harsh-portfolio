"use client";

import { useSyncExternalStore } from "react";
import { LINKS } from "@/shared/data/portfolio";
import { CONTACT } from "../content";
import base from "../base.module.css";
import styles from "../contact.module.css";
import { Arrow, Label, Marked, Signature } from "./Text";
import useScene from "./useScene";

const clock = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "Asia/Kolkata",
});
const everySecond = (callback) => {
  const timer = setInterval(callback, 1000);
  return () => clearInterval(timer);
};

function LocalTime() {
  const time = useSyncExternalStore(
    everySecond,
    () => clock.format(),
    () => ""
  );
  return <span>Local time {time && `${time} IST`}</span>;
}

export default function Contact() {
  const section = useScene();
  return (
    <section
      ref={section}
      id="contact"
      data-dome=""
      aria-labelledby="contact-title"
      className={`${base.section} ${base.dome} ${styles.contact}`}
    >
      <div className={styles.stage}>
        <Label className={styles.label}>Contact</Label>
        <div className={styles.middle}>
          <h2 id="contact-title">
            <Marked>{CONTACT.title}</Marked>
          </h2>
          <p>{CONTACT.text}</p>
          <a href={LINKS.email} className={base.pill}>
            <span>
              <Arrow />
            </span>
            {CONTACT.email}
          </a>
          <ul>
            {CONTACT.links.map(({ href, label }) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noopener noreferrer">
                  {label} <Arrow out />
                </a>
              </li>
            ))}
          </ul>
          <Signature className={styles.signature} />
        </div>
        <footer className={styles.footer}>
          <span>© 2026 Harsh Kumar</span>
          <LocalTime />
          <a href="#home">Back to top ↑</a>
        </footer>
      </div>
    </section>
  );
}
