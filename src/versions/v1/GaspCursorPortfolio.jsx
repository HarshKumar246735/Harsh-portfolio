import About from "@/versions/v1/components/About";
import AgentLayer from "@/versions/v1/components/AgentLayer";
import Contact from "@/versions/v1/components/Contact";
import Footer from "@/versions/v1/components/Footer";
import FullStack from "@/versions/v1/components/FullStack";
import Hero from "@/versions/v1/components/Hero";
import Journey from "@/versions/v1/components/Journey";
import Navbar from "@/versions/v1/components/Navbar";
import Projects from "@/versions/v1/components/Projects";
import Skills from "@/versions/v1/components/Skills";

export default function GaspCursorPortfolio() {
  return (
    <>
      <div data-agent-root className="w-full overflow-hidden bg-paper">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Skills />
          <FullStack />
          <Projects />
          <Journey />
          <Contact />
        </main>
        <Footer />
      </div>
      <AgentLayer />
    </>
  );
}
