import Hero from "../sections/Hero";
import Marquee from "../sections/Marquee";
import About from "../sections/About";
import Skills from "../sections/Skills";
import Experience from "../sections/Experience";
import Projects from "../sections/Projects";
import CloudArchitecture from "../sections/CloudArchitecture";
import DevOpsPipeline from "../sections/DevOpsPipeline";
import Education from "../sections/Education";
import AISection from "../sections/AISection";
import Contact from "../sections/Contact";

export default function Home({ ready }) {
  return (
    <main data-testid="home-page">
      <Hero ready={ready} />
      <Marquee />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <CloudArchitecture />
      <DevOpsPipeline />
      <Education />
      <AISection />
      <Contact />
    </main>
  );
}
