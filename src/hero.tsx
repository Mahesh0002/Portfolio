
import { lazy, Suspense } from "react";
import { ArrowDown } from "lucide-react";

import HeroText from "../app/features/home/components/HeroText";

const HeroScene = lazy(
  () => import("../app/features/home/components/HeroScene")
);

export default function Hero() {
  return (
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
      {/* ============================================ */}
      {/* FULL-WIDTH 3D ENVIRONMENT */}
      {/* ============================================ */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute inset-0 z-0
          overflow-hidden
        "
      >
        <Suspense
          fallback={
            <div
              className="
                absolute inset-0
                bg-[radial-gradient(ellipse_at_74%_48%,color-mix(in_srgb,var(--color-accent)_16%,transparent),transparent_55%)]
              "
            />
          }
        >
          <HeroScene />
        </Suspense>
      </div>

      {/* ============================================ */}
      {/* TEXT READABILITY */}
      {/* ============================================ */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute inset-0 z-[1]

          [background-image:linear-gradient(90deg,var(--color-canvas)_0%,color-mix(in_srgb,var(--color-canvas)_96%,transparent)_22%,color-mix(in_srgb,var(--color-canvas)_88%,transparent)_36%,color-mix(in_srgb,var(--color-canvas)_66%,transparent)_50%,color-mix(in_srgb,var(--color-canvas)_25%,transparent)_68%,transparent_88%)]

          max-[720px]:[background-image:linear-gradient(180deg,var(--color-canvas)_0%,color-mix(in_srgb,var(--color-canvas)_96%,transparent)_32%,color-mix(in_srgb,var(--color-canvas)_78%,transparent)_56%,color-mix(in_srgb,var(--color-canvas)_30%,transparent)_78%,transparent_100%)]
        "
      />

      {/* ============================================ */}
      {/* HERO CONTENT */}
      {/* ============================================ */}

      <div
        className="
          relative z-10
          flex min-h-[100svh]
          w-full items-center

          px-6
          sm:px-10
          lg:px-10
          xl:px-14

          py-32

          max-[720px]:items-start
          max-[720px]:pt-36
          max-[720px]:pb-28
        "
      >
        <div
          className="
            mx-auto
            w-full
            max-w-[var(--content-max-width)]
          "
        >
          <div
            className="
              w-full
              max-w-[60rem]
              lg:w-[82%]
              min-w-0
            "
          >
            <HeroText />
          </div>
        </div>
      </div>

      {/* ============================================ */}
      {/* BOTTOM TRANSITION */}
      {/* ============================================ */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute inset-x-0 bottom-0 z-20
          h-24 sm:h-32

          bg-gradient-to-b
          from-transparent
          via-canvas/25
          to-canvas
        "
      />

      {/* ============================================ */}
      {/* SCROLL INDICATOR */}
      {/* ============================================ */}

      <div
        className="
          pointer-events-none
          absolute inset-x-0 bottom-7 z-30
          mx-auto
          flex w-full
          max-w-[var(--content-max-width)]
          justify-end

          px-6
          sm:px-10
          lg:px-10
          xl:px-14
        "
      >
        <a
          href="#projects"
          aria-label="Explore projects"
          className="
            pointer-events-auto
            group
            inline-flex items-center gap-3

            text-[10px]
            font-medium
            uppercase
            tracking-[0.19em]
            text-secondary/60

            transition-colors
            duration-300

            hover:text-primary

            focus-visible:outline
            focus-visible:outline-2
            focus-visible:outline-offset-4
            focus-visible:outline-accent
          "
        >
          <span>Explore what's next</span>

          <span
            className="
              flex size-9
              items-center justify-center
              rounded-full
              border border-border/60

              transition-all
              duration-300

              group-hover:border-accent/50
              group-hover:bg-accent/5
              group-hover:text-accent
            "
          >
            <ArrowDown
              size={15}
              strokeWidth={1.6}
              className="
                transition-transform
                duration-300
                group-hover:translate-y-1
              "
            />
          </span>
        </a>
      </div>
    </section>
  );
}
