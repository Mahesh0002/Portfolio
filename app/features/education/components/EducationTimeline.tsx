
import { MapPin, GraduationCap, ArrowUpRight } from "lucide-react";

import { EDUCATION } from "../data/education";

export default function EducationTimeline() {
  return (
    <div className="relative w-full">

      {/* ============================================ */}
      {/* SECTION INTRODUCTION */}
      {/* ============================================ */}

      <header className="mb-20">

        <div className="mb-9 flex items-center gap-5">
          <span className="
            text-[10px] font-semibold
            uppercase tracking-[0.24em]
            text-accent
          ">
            04 / Education & learning
          </span>

          <div className="h-px flex-1 bg-border/50" />

          <span className="
            hidden sm:block
            text-[10px] uppercase
            tracking-[0.18em]
            text-secondary/50
          ">
            Academic journey
          </span>
        </div>

        <div className="
          grid grid-cols-1
          gap-6
          lg:grid-cols-[1fr_0.65fr]
          lg:items-end
        ">
          <div>
            <p className="
              mb-5
              text-xs font-medium
              uppercase tracking-[0.19em]
              text-secondary
            ">
              Foundations and milestones
            </p>

            <h2 className="
              max-w-[12ch]
              text-[clamp(3.5rem,7vw,6.5rem)]
              font-semibold
              leading-[0.94]
              tracking-[-0.075em]
              text-primary
            ">
              A path of
              <span className="block text-accent">
                learning.
              </span>
            </h2>
          </div>

          <p className="
            max-w-[40ch]
            text-sm sm:text-base
            leading-[1.9]
            text-secondary
            lg:justify-self-end
            lg:pb-2
          ">
            Every milestone represents another step in building
            the knowledge, perspective and technical foundations
            behind my work.
          </p>
        </div>
      </header>

      {/* ============================================ */}
      {/* TIMELINE */}
      {/* ============================================ */}

      <div className="relative">

        {/* Continuous timeline line */}
        <div
          aria-hidden="true"
          className="
            absolute
            left-[156px]
            top-3 bottom-10
            w-px

            bg-gradient-to-b
            from-accent/70
            via-border
            to-border/10

            max-[720px]:left-[11px]
          "
        />

        <ol className="relative space-y-0">
          {EDUCATION.map((milestone, index) => (
            <li
              key={milestone.id}
              className="
                group
                grid
                grid-cols-[140px_32px_minmax(0,1fr)]
                pb-16
                last:pb-0

                max-[720px]:grid-cols-[24px_minmax(0,1fr)]
                max-[720px]:pb-12
              "
            >
              {/* ================================= */}
              {/* DATE COLUMN */}
              {/* ================================= */}

              <div className="
                pt-1 pr-5
                max-[720px]:hidden
              ">
                <p className="
                  font-mono
                  text-xs
                  leading-relaxed
                  text-secondary
                  tabular-nums
                ">
                  {milestone.dates}
                </p>

                <p className="
                  mt-3
                  text-[9px]
                  font-medium
                  uppercase
                  tracking-[0.17em]
                  text-secondary/40
                ">
                  MILESTONE {String(index + 1).padStart(2, "0")}
                </p>
              </div>

              {/* ================================= */}
              {/* TIMELINE NODE */}
              {/* ================================= */}

              <div className="
                relative z-10
                flex justify-center
              ">
                <div className="
                  flex size-[14px]
                  items-center justify-center
                  rounded-full
                  border border-accent/45
                  bg-canvas

                  transition-all duration-300
                  group-hover:border-accent
                  group-hover:scale-110
                  group-hover:shadow-[0_0_16px_rgba(169,154,255,0.25)]
                ">
                  <div className="
                    size-1.5
                    rounded-full
                    bg-accent
                    transition-transform duration-300
                    group-hover:scale-125
                  " />
                </div>
              </div>

              {/* ================================= */}
              {/* MILESTONE CONTENT */}
              {/* ================================= */}

              <article className="
                min-w-0
                pl-8
                max-[720px]:pl-5
              ">

                {/* Mobile date */}
                <div className="
                  mb-4 flex flex-wrap items-center gap-3
                  min-[721px]:hidden
                ">
                  <span className="
                    font-mono text-xs
                    text-secondary
                    tabular-nums
                  ">
                    {milestone.dates}
                  </span>

                  <span className="
                    text-[9px]
                    uppercase tracking-[0.16em]
                    text-secondary/40
                  ">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                {/* Degree and field */}
                <div className="
                  flex flex-wrap
                  items-baseline
                  gap-x-2 gap-y-1
                ">
                  <h3 className="
                    text-xl sm:text-2xl lg:text-3xl
                    font-semibold
                    leading-tight
                    tracking-[-0.045em]
                    text-primary

                    transition-colors duration-300
                    group-hover:text-accent/90
                  ">
                    {milestone.degree}
                  </h3>

                  {milestone.field && (
                    <span className="
                      text-base sm:text-lg
                      font-medium
                      text-accent
                    ">
                      {milestone.field}
                    </span>
                  )}
                </div>

                {/* Institution */}
                <p className="
                  mt-3
                  text-sm sm:text-base
                  font-medium
                  text-primary/85
                ">
                  {milestone.institution}
                </p>

                {/* Location */}
                {milestone.location && (
                  <p className="
                    mt-2
                    flex items-center gap-1.5
                    text-xs sm:text-sm
                    text-secondary/70
                  ">
                    <MapPin
                      size={14}
                      className="shrink-0 text-accent/70"
                    />

                    {milestone.location}
                  </p>
                )}

                {/* Description */}
                {milestone.note && (
                  <p className="
                    mt-5
                    max-w-[58ch]
                    text-sm
                    leading-[1.9]
                    text-secondary/75
                  ">
                    {milestone.note}
                  </p>
                )}

                {/* Hover accent */}
                <div className="
                  mt-7
                  h-px
                  w-10
                  bg-border/70

                  transition-all duration-500
                  group-hover:w-20
                  group-hover:bg-accent/60
                " />

              </article>
            </li>
          ))}
        </ol>

      </div>

      {/* ============================================ */}
      {/* CLOSING DETAIL */}
      {/* ============================================ */}

      <div className="
        mt-20
        flex items-center gap-4
        border-t border-border/50
        pt-7
      ">
        <GraduationCap
          size={17}
          className="text-accent/70"
        />

        <span className="
          text-[10px]
          uppercase tracking-[0.19em]
          text-secondary/55
        ">
          Learning is a continuous journey
        </span>
      </div>

    </div>
  );
}
