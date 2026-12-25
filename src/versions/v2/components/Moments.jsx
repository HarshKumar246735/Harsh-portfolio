import { MOMENTS } from "../content";
import styles from "../series.module.css";
import Picture from "./Picture";
import SectionTitle from "./SectionTitle";

/* One laurel branch; the right one is the same, mirrored. */
function Laurel() {
  return (
    <svg viewBox="0 0 20 44" aria-hidden="true" className={styles.laurel}>
      <path d="M17 42C7 36 3 24 7 4" fill="none" stroke="currentColor" />
      {[8, 15, 22, 29, 35].map((y, index) => (
        <g key={y} transform={`translate(${6 + index * index * 0.35} ${y})`} fill="currentColor">
          <ellipse rx="1.7" ry="4.2" transform="rotate(-38) translate(-3 0)" />
          <ellipse rx="1.7" ry="4.2" transform="rotate(32) translate(3 0)" />
        </g>
      ))}
    </svg>
  );
}

export default function Moments() {
  return (
    <section id="moments" className={styles.section}>
      <SectionTitle kicker="Season highlights">Top Moments</SectionTitle>
      <ul className={styles.moments}>
        {MOMENTS.map(({ label, title, place, text, image }, index) => (
          <li key={title} data-reveal="" data-play="" style={{ "--i": index }}>
            <div className={styles.laurels}>
              <Laurel />
              <Picture src={image} />
              <Laurel />
            </div>
            <p className={styles.award}>{label}</p>
            <h3>{title}</h3>
            <p className={styles.place}>{place}</p>
            <p>{text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
