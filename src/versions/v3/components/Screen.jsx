import Image from "next/image";
import { PAGES } from "../content";
import styles from "../base.module.css";

const FRAME = 0.625; /* height of a screen, as a part of its width */

/* A page playing on a screen: a tall picture that slowly scrolls. */
export default function Screen({ id, sizes, eager = false }) {
  const { src, width, height } = PAGES[id];
  return (
    <span
      className={styles.screen}
      style={{
        "--pan": `${(-100 * (1 - (FRAME * width) / height)).toFixed(2)}%`,
        "--pan-time": `${Math.round((height / width) * 9)}s`,
      }}
    >
      <Image
        src={src}
        width={width}
        height={height}
        sizes={sizes}
        alt=""
        loading={eager ? "eager" : "lazy"}
      />
    </span>
  );
}
