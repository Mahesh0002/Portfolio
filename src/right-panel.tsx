import Hero from "./hero";
import Home from "./home";
import Projects from "./projects";
import Research from "./research";
import Education from "./education";
import Contact from "./contact";

export default function RightPanel() {
  return (
    <main
      className="relative z-10 min-h-screen pt-8 pb-12 pl-[var(--rail-width)] pr-8 overflow-y-auto"
    >
      <Hero />
      <Home />
      <Projects />
      <Research />
      <Education />
      <Contact />
    </main>
  );
}
