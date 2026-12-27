import { MotionConfig } from "framer-motion";
import { Navbar } from "./components/Navbar";
import { About } from "./sections/About";
import { Contact } from "./sections/Contact";
import { Hero } from "./sections/Hero";
import { Projects } from "./sections/Projects";
import { Skills } from "./sections/Skills";
import { Timeline } from "./sections/Timeline";

export default function App() {
  return (
    // reducedMotion="user": Framer skips movement for people who ask the OS for less motion
    <MotionConfig reducedMotion="user">
      <a href="#projects" className="btn btn-yellow sr-only z-50 focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
        Skip to projects
      </a>
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <Timeline />
        <Skills />
        <About />
        <Contact />
      </main>
    </MotionConfig>
  );
}
