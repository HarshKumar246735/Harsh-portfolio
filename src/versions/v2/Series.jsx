import { Bebas_Neue, Figtree, Instrument_Serif } from "next/font/google";
import About from "./components/About";
import Ending from "./components/Ending";
import Journey from "./components/Journey";
import Moments from "./components/Moments";
import Originals from "./components/Originals";
import Shell from "./components/Shell";
import Skills from "./components/Skills";
import Story from "./components/Story";
import TopPicks from "./components/TopPicks";

const display = Bebas_Neue({ subsets: ["latin"], weight: "400", variable: "--font-display" });
const body = Figtree({ subsets: ["latin"], variable: "--font-text" });
const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  variable: "--font-quote",
});

/* V2, "The Series": a portfolio that behaves like a streaming service. The
   keys are the ones in SECTIONS (content.js); Shell puts them in the order of
   the profile that is watching. */
export default function Series() {
  return (
    <Shell
      fonts={`${display.variable} ${body.variable} ${serif.variable}`}
      sections={{
        story: <Story />,
        moments: <Moments />,
        skills: <Skills />,
        projects: <Originals />,
        about: <About />,
        experience: <Journey />,
        picks: <TopPicks />,
      }}
      ending={<Ending />}
    />
  );
}
