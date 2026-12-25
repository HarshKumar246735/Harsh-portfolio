"use client";

import { useEffect, useRef, useState } from "react";
import styles from "../series.module.css";

/* A row that scrolls sideways, with arrows for people who use a mouse. */
export default function Row({ label, className = "", children }) {
  const list = useRef(null);
  const [edges, setEdges] = useState({ start: true, end: true });

  useEffect(() => {
    const element = list.current;
    const measure = () => {
      const { scrollLeft, clientWidth, scrollWidth } = element;
      setEdges({ start: scrollLeft < 8, end: scrollLeft + clientWidth > scrollWidth - 8 });
    };
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    element.addEventListener("scroll", measure, { passive: true });
    return () => {
      observer.disconnect();
      element.removeEventListener("scroll", measure);
    };
  }, []);

  const move = (direction) =>
    list.current.scrollBy({
      left: direction * list.current.clientWidth * 0.75,
      behavior: "smooth",
    });

  return (
    <div className={styles.row}>
      <ul ref={list} aria-label={label} className={`${styles.rowList} ${className}`}>
        {children}
      </ul>
      <button
        type="button"
        aria-label={`${label}: previous`}
        hidden={edges.start}
        onClick={() => move(-1)}
      >
        ‹
      </button>
      <button
        type="button"
        aria-label={`${label}: next`}
        hidden={edges.end}
        onClick={() => move(1)}
      >
        ›
      </button>
    </div>
  );
}
