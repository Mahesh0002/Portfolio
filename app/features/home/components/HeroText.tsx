
import {
  ArrowDownRight,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

export default function HeroText() {
  return (
    <div className="
      flex w-full max-w-[54rem]
      flex-col items-start
      justify-center
    ">

      {/* ============================================ */}
      {/* EYEBROW */}
      {/* ============================================ */}

      <div className="
        mb-9
        inline-flex items-center gap-3
      ">
        <span className="
          relative flex size-2
          shrink-0
        ">
          <span className="
            absolute inline-flex
            size-full rounded-full
            bg-accent/40
          " />

          <span className="
            relative inline-flex
            size-2 rounded-full
            bg-accent
          " />
        </span>

        <span className="
          text-[10px] sm:text-[11px]
          font-semibold uppercase
          tracking-[0.23em]
          text-secondary
        ">
          Systems Engineering · Applied ML · Algorithms
        </span>
      </div>

      {/* ============================================ */}
      {/* NAME */}
      {/* ============================================ */}

      <h1
        className="
          mb-7
          text-[clamp(4.5rem,9.5vw,8.75rem)]
          font-semibold
          leading-[0.86]
          tracking-[-0.085em]
          text-primary
        "
      >
        <span
          data-hero-name-initial
          className="
            inline-block
            accent-letter
          "
        >
          M
        </span>ahesh<span className="text-accent/50">.</span>
      </h1>

      {/* ============================================ */}
      {/* PROFESSIONAL IDENTITY */}
      {/* ============================================ */}

      <div className="
        mb-8
        flex flex-wrap
        items-center
        gap-x-3 gap-y-2
      ">
        <span className="
          text-base sm:text-lg
          font-medium
          text-primary
        ">
          Computer Science Undergraduate
        </span>

        <span className="
          size-1 rounded-full
          bg-accent/70
        " />

        <span className="
          text-sm sm:text-base
          text-secondary
        ">
          Engineering & Research
        </span>
      </div>

      {/* ============================================ */}
      {/* ENGINEERING PHILOSOPHY */}
      {/* ============================================ */}

      <div className="
        max-w-[49ch]
      ">

        <p className="
          text-[clamp(1.2rem,2.1vw,1.65rem)]
          leading-[1.55]
          tracking-[-0.035em]
          text-secondary
        ">
          I build software where{" "}
          <span className="
            font-medium
            text-primary
          ">
            architecture, correctness, and performance
          </span>{" "}
          are deliberate engineering decisions.
        </p>

        <p className="
          mt-5
          max-w-[46ch]
          text-sm sm:text-base
          leading-[1.9]
          text-secondary/75
        ">
          Working across native systems, applied machine
          learning, and algorithmic problem-solving —
          with a focus on explicit boundaries, deterministic
          methods, and measurable results.
        </p>

      </div>

      {/* ============================================ */}
      {/* ACTIONS */}
      {/* ============================================ */}

      <div className="
        mt-10
        flex flex-wrap
        items-center
        gap-x-7 gap-y-4
      ">

        {/* Primary action */}
        <a
          href="#projects"
          className="
            group
            inline-flex
            items-center
            gap-3

            rounded-full
            bg-accent
            px-6 py-3.5

            text-sm
            font-semibold
            text-canvas

            shadow-[0_0_30px_rgba(145,155,255,0.10)]

            transition-all
            duration-300

            hover:-translate-y-1
            hover:shadow-[0_0_38px_rgba(145,155,255,0.24)]

            focus-visible:outline
            focus-visible:outline-2
            focus-visible:outline-offset-4
            focus-visible:outline-accent

            motion-reduce:transition-none
          "
        >
          Explore my work

          <ArrowUpRight
            size={17}
            strokeWidth={1.8}
            className="
              transition-transform
              duration-300
              group-hover:translate-x-1
              group-hover:-translate-y-1
            "
          />
        </a>

        {/* Secondary action */}
        <a
          href="#contact"
          className="
            group
            inline-flex
            items-center
            gap-2

            py-3
            text-sm
            font-medium
            text-secondary

            transition-colors
            duration-300

            hover:text-primary

            focus-visible:outline
            focus-visible:outline-2
            focus-visible:outline-offset-4
            focus-visible:outline-accent
          "
        >
          Get in touch

          <ArrowDownRight
            size={16}
            strokeWidth={1.7}
            className="
              transition-transform
              duration-300
              group-hover:translate-x-1
              group-hover:translate-y-1
            "
          />
        </a>

      </div>

      {/* ============================================ */}
      {/* ENGINEERING PRINCIPLES */}
      {/* ============================================ */}

      <div className="
        mt-16 sm:mt-20
        flex flex-wrap
        items-center
        gap-x-4 gap-y-3
      ">
        <Sparkles
          size={14}
          className="shrink-0 text-accent/70"
        />

        {[
          "First principles",
          "Explicit boundaries",
          "Verifiable results",
        ].map((principle, index) => (
          <div
            key={principle}
            className="flex items-center gap-4"
          >
            <span className="
              text-[9px] sm:text-[10px]
              font-medium
              uppercase
              tracking-[0.16em]
              text-secondary/65
              whitespace-nowrap
            ">
              {principle}
            </span>

            {index !== 2 && (
              <span className="
                size-1
                rounded-full
                bg-accent/50
              " />
            )}
          </div>
        ))}

      </div>

    </div>
  );
}
