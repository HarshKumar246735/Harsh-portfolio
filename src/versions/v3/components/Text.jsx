import styles from "../base.module.css";

/* "a *b* c" with b in <em>. */
export function Marked({ children }) {
  return children
    .split("*")
    .map((part, index) => (index % 2 ? <em key={index}>{part}</em> : part));
}

export function Label({ children, className = "" }) {
  return <p className={`${styles.label} ${className}`}>{children}</p>;
}

export function Arrow({ out = false }) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className={styles.arrow}>
      <path d={out ? "M4.5 11.5l7-7M5.5 4.5h6v6" : "M2.5 8h11M9 3.5 13.5 8 9 12.5"} />
    </svg>
  );
}

export function Signature({ className = "" }) {
  return (
    <span aria-hidden="true" className={`${styles.signature} ${className}`}>
      Harsh
    </span>
  );
}
