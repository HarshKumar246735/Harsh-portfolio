"use client";

import Image from "next/image";
import gsap from "gsap";
import { HERO, PORTRAIT, SCREENINGS } from "../content";
import base from "../base.module.css";
import styles from "../hero.module.css";
import Header from "./Header";
import Screen from "./Screen";
import { Arrow, Marked, Signature } from "./Text";
import useScene from "./useScene";

/* The screens stand in a circle around the visitor, in this many places. */
const PLACES = 18;
const RING = Array.from({ length: PLACES }, (_, index) => SCREENINGS[index % SCREENINGS.length].id);

/* While the blue sheet slides over the hero, the portrait sinks behind it. */
function direct(section) {
  const layers = gsap.utils.toArray("[data-sink]", section);
  return {
    draw: (progress) =>
      layers.forEach((layer) => {
        layer.style.transform = `translateY(${progress * layer.dataset.sink}svh)`;
      }),
    stop: () => layers.forEach((layer) => layer.style.removeProperty("transform")),
  };
}

export default function Hero() {
  const section = useScene(direct);
  return (
    <section ref={section} id="home" className={`${base.section} ${styles.hero}`}>
      <div className={styles.stage}>
        <div aria-hidden="true" data-sink="26" className={styles.strip}>
          <div className={styles.ring} style={{ "--places": PLACES }}>
            {RING.map((id, index) => (
              <div key={index} className={styles.place} style={{ "--i": index }}>
                <Screen id={id} sizes="(min-width: 64rem) 26vw, 230px" eager />
              </div>
            ))}
          </div>
        </div>

        <Header />

        <div data-sink="14" className={styles.portrait}>
          <Image
            {...PORTRAIT}
            alt="Harsh Kumar, smiling, in a dark denim jacket"
            sizes="(min-width: 64rem) 54vw, 120vw"
            preload
            fetchPriority="high"
          />
        </div>

        <div className={styles.intro}>
          <p className={styles.hello}>{HERO.hello}</p>
          <h1>
            {HERO.title.map((line, index) => (
              <span key={line} style={{ "--i": index }}>
                <span>{line} </span>
              </span>
            ))}
          </h1>
          <a href="#work" className={base.pill}>
            <span>
              <Arrow />
            </span>
            See my work
          </a>
        </div>

        <div className={styles.quote}>
          <p>
            <Marked>{HERO.quote}</Marked>
          </p>
          <Signature />
        </div>
      </div>
    </section>
  );
}
