import { lazy, Suspense } from "react";

import HeroText from "../features/home/components/HeroText";
import ProjectsBookshelf from "../features/projects/components/ProjectsBookshelf";
import ResearchGrid from "../features/research/components/ResearchGrid";
import EducationTimeline from "../features/education/components/EducationTimeline";

const HeroScene = lazy(
  () => import("../features/home/components/HeroScene")
);

const Section = ({
  id,
  children,
}: {
  id: string;
  children: React.ReactNode;
}) => (
  <section
    id={id}
    className="
      relative
      w-full
      scroll-mt-20
      border-t border-border/30
      px-6 py-24
      sm:px-10 sm:py-28
      lg:px-14 lg:py-32
      xl:px-20
    "
  >
    <div className="mx-auto w-full max-w-[var(--content-max-width)]">
      {children}
    </div>
  </section>
);

export default function Home() {
  return (
    <main className="relative isolate w-full min-w-0 overflow-x-clip">

      {/* ================================================== */}
      {/* HERO */}
      {/* ================================================== */}

      <section
        id="home"
        className="
          relative isolate
          flex min-h-[100svh]
          w-full items-center
          overflow-hidden
          bg-canvas
        "
      >
        {/* Full-bleed 3D background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
        >
          <Suspense
            fallback={
              <div
                className="
                  absolute inset-0
                  bg-[radial-gradient(ellipse_at_74%_48%,rgba(145,155,255,0.17),transparent_52%)]
                "
              />
            }
          >
            <HeroScene />
          </Suspense>
        </div>

        {/* Text readability gradient */}
        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute inset-0 z-[1]
            bg-[linear-gradient(90deg,#080b14_0%,rgba(8,11,20,0.94)_25%,rgba(8,11,20,0.76)_46%,rgba(8,11,20,0.22)_70%,rgba(8,11,20,0.04)_100%)]
            max-[720px]:bg-[linear-gradient(180deg,#080b14_0%,rgba(8,11,20,0.92)_38%,rgba(8,11,20,0.48)_70%,rgba(8,11,20,0.12)_100%)]
          "
        />

        {/* Bottom transition into the rest of the page */}
        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute inset-x-0 bottom-0 z-[2]
            h-28
            bg-gradient-to-b
            from-transparent to-canvas/70
          "
        />

        {/* Hero information */}
        <div
          className="
            relative z-10
            flex min-h-[100svh]
            w-full items-center
            px-6 py-28
            sm:px-10
            lg:px-14
            xl:px-20
            max-[720px]:items-start
            max-[720px]:pt-36
            max-[720px]:pb-24
          "
        >
          <div
            className="
              w-full
              md:w-[82%]
              lg:w-3/4
              lg:max-w-5xl
            "
          >
            <HeroText />
          </div>
        </div>
      </section>

      {/* ================================================== */}
      {/* PROJECTS */}
      {/* ================================================== */}

      <Section id="projects">
        <ProjectsBookshelf />
      </Section>

      {/* ================================================== */}
      {/* RESEARCH */}
      {/* ================================================== */}

      <Section id="research">
        <ResearchGrid />
      </Section>

      {/* ================================================== */}
      {/* EDUCATION */}
      {/* ================================================== */}

      <Section id="education">
        <EducationTimeline />
      </Section>

      {/* ================================================== */}
      {/* CONTACT */}
      {/* ================================================== */}

      <Section id="contact">
        <div className="max-w-2xl">
          <h2 className="text-section mb-8">
            <span className="accent-letter">C</span>ontact
          </h2>

          <p className="text-body leading-relaxed text-secondary">
            Contact details coming soon.
          </p>
        </div>
      </Section>

    </main>
  );
}
