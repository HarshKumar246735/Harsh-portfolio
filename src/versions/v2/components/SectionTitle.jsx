import styles from "../series.module.css";

export default function SectionTitle({ kicker, note, children }) {
  return (
    <div className={styles.sectionTitle} data-reveal="">
      <div>
        <p className={styles.kicker}>{kicker}</p>
        <h2>{children}</h2>
      </div>
      {note && <p className={styles.note}>{note}</p>}
    </div>
  );
}
