import { Inter, Mrs_Saint_Delafield, Newsreader, Space_Mono } from "next/font/google";
import Contact from "./components/Contact";
import Door from "./components/Door";
import Hero from "./components/Hero";
import Journey from "./components/Journey";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Theatre from "./components/Theatre";
import styles from "./base.module.css";

const serif = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  variable: "--font-serif",
});
const text = Inter({ subsets: ["latin"], variable: "--font-text" });
const label = Space_Mono({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-label" });
const pen = Mrs_Saint_Delafield({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-pen",
  preload: false,
});

/* V3, "Blue Door": the page closes into an arched door, and scrolling opens it.
   Every section is a stage that stays put while the scrolling plays it (see
   useScene). With reduced motion, on very low screens and without scripts, the
   same sections are a plain page. */
export default function BlueDoor() {
  return (
    <div
      className={`${styles.root} ${serif.variable} ${text.variable} ${label.variable} ${pen.variable}`}
    >
      <main>
        <Hero />
        <Door />
        <Theatre />
        <Projects />
        <Skills />
        <Journey />
        <Contact />
      </main>
    </div>
  );
}
