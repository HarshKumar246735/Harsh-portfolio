"use client";

import { useRef } from "react";
import { LINKS } from "@/shared/data/portfolio";
import { NAV } from "../content";
import styles from "../hero.module.css";
import { Arrow } from "./Text";

const Links = ({ onClick }) =>
  NAV.map(({ href, label }) => (
    <li key={href}>
      <a href={href} onClick={onClick}>
        {label}
      </a>
    </li>
  ));

const Resume = () => (
  <a href={LINKS.resume} target="_blank" rel="noopener noreferrer" className={styles.resume}>
    Resume <Arrow out />
  </a>
);

export default function Header() {
  const menu = useRef(null);
  return (
    <header className={styles.header}>
      <a href="#home" className={styles.brand} aria-label="Harsh Kumar, top of the page">
        harsh<span>.</span>
      </a>
      <nav aria-label="Sections" className={styles.nav}>
        <ul>
          <Links />
        </ul>
        <Resume />
      </nav>

      <button type="button" popoverTarget="blue-door-menu" className={styles.menuButton}>
        Menu
      </button>
      <nav id="blue-door-menu" ref={menu} popover="auto" aria-label="Menu" className={styles.menu}>
        <ul>
          <Links onClick={() => menu.current.hidePopover()} />
        </ul>
        <Resume />
      </nav>
    </header>
  );
}
