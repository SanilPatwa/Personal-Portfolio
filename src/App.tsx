import { MotionConfig } from "framer-motion";
import Lenis from "lenis";
import { useCallback, useEffect, useState } from "react";
import { profile } from "./data";

import { CustomCursor } from "./components/CustomCursor";
import { Navbar } from "./components/Navbar";
import { Preloader } from "./components/Preloader";
import { ScrollProgress } from "./components/ScrollProgress";

import { About } from "./sections/About";
import { Contact } from "./sections/Contact";
import { Education } from "./sections/Education";
import { Experience } from "./sections/Experience";
import { Footer } from "./sections/Footer";
import { Hero } from "./sections/Hero";
import { Projects } from "./sections/Projects";
import { Skills } from "./sections/Skills";

export default function App() {
  // false while the preloader is showing; the hero waits for this before animating
  const [introDone, setIntroDone] = useState(false);
  const handleIntroDone = useCallback(() => setIntroDone(true), []);

  // Smooth scrolling with Lenis (skipped for reduced-motion users)
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({
      autoRaf: true, // Lenis runs its own requestAnimationFrame loop
      anchors: { offset: -72 }, // smooth-scroll #links, leaving room for the navbar
    });
    return () => lenis.destroy();
  }, []);

  return (
    // reducedMotion="user": Framer skips movement for people who ask the OS for less motion
    <MotionConfig reducedMotion="user">
      <a
        href="#about"
        className="sr-only z-[200] rounded-full bg-accent px-4 py-2 text-bg focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
      >
        Skip to content
      </a>

      <Preloader initials={profile.initials} onDone={handleIntroDone} />
      <ScrollProgress />
      <CustomCursor />
      <Navbar />

      <main>
        <Hero ready={introDone} />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  );
}
