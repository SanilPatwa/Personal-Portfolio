import { MotionConfig } from "framer-motion";
import { useState } from "react";
import { Navbar } from "./components/Navbar";
import { SmoothScroll } from "./components/SmoothScroll";
import { Wire } from "./components/Wire";
import { About } from "./sections/About";
import { Contact } from "./sections/Contact";
import { Hero } from "./sections/Hero";
import { Projects } from "./sections/Projects";
import { Skills } from "./sections/Skills";
import { Timeline } from "./sections/Timeline";

export default function App() {
  // True once the page-long wire has reached the contact sign and plugged in
  const [powered, setPowered] = useState(false);

  return (
    // reducedMotion="user": Framer skips movement for people who ask the OS for less motion
    <MotionConfig reducedMotion="user">
      <a href="#projects" className="btn btn-yellow sr-only z-50 focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
        Skip to projects
      </a>
      <SmoothScroll />
      <Navbar />
      <main className="relative">
        <Hero />
        <Projects />
        <Timeline />
        <Skills />
        <About />
        <Contact powered={powered} />
        <Wire onPlug={setPowered} />
      </main>
    </MotionConfig>
  );
}
