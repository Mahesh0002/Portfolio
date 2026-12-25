
export default function Home() {
  const focusAreas = [
    {
      number: "01",
      title: "Interactive",
      description: "Building interactive software and digital experiences.",
    },
    {
      number: "02",
      title: "Spatial",
      description: "Exploring spatial interfaces and creative computing.",
    },
    {
      number: "03",
      title: "Systems",
      description: "Engineering software with an interest in how systems work.",
    },
  ];

  return (
    <section
      id="home-content"
      className="
        relative isolate
        w-full overflow-hidden
        scroll-mt-20
        border-t border-border/30
        bg-canvas
        px-6 py-28
        sm:px-10 sm:py-32
        lg:px-14 lg:py-36
        xl:px-20
      "
    >
      {/* Subtle atmospheric background */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -right-40 top-0
          size-[500px]
          rounded-full
          bg-accent/[0.035]
          blur-[130px]
        "
      />

      <div className="relative mx-auto w-full max-w-[var(--content-max-width)]">

        {/* Section heading */}
        <div className="mb-16 flex items-center gap-5">
          <span className="
            text-[10px] font-semibold
            uppercase tracking-[0.24em]
            text-accent
          ">
            01 / Introduction
          </span>

          <div className="h-px flex-1 bg-border/50" />

          <span className="
            hidden sm:block
            text-[10px] uppercase
            tracking-[0.18em]
            text-secondary/60
          ">
            A little about my work
          </span>
        </div>

        {/* Main composition */}
        <div className="
          grid grid-cols-1
          gap-16
          lg:grid-cols-[1.15fr_0.85fr]
          lg:gap-20
          xl:gap-28
        ">

          {/* Left: Introduction */}
          <div className="flex flex-col items-start">

            <p className="
              mb-7
              text-xs font-medium
              uppercase tracking-[0.2em]
              text-secondary
            ">
              Beyond the introduction
            </p>

            <h2 className="
              max-w-[13ch]
              text-[clamp(3rem,6.5vw,6.5rem)]
              font-semibold
              leading-[0.98]
              tracking-[-0.075em]
              text-primary
            ">
              Building at the
              <span className="block text-accent">
                intersection
              </span>
              of ideas.
            </h2>

            <p className="
              mt-9
              max-w-[48ch]
              text-base sm:text-lg
              leading-[1.9]
              text-secondary
            ">
              I build{" "}
              <span className="text-primary font-medium">
                interactive, spatial, and systems software.
              </span>{" "}
              I'm interested in the intersection of engineering,
              computation, and creative expression.
            </p>

            <p className="
              mt-4
              max-w-[46ch]
              text-sm sm:text-base
              leading-[1.9]
              text-secondary/70
            ">
              Currently exploring creative coding and engineering
              research, with a focus on experimenting, understanding
              complex ideas, and turning them into working software.
            </p>

          </div>

          {/* Right: Areas of focus */}
          <div className="flex flex-col justify-center">

            <div className="
              mb-7 flex items-center
              justify-between
            ">
              <span className="
                text-[10px] font-semibold
                uppercase tracking-[0.2em]
                text-secondary
              ">
                Areas of interest
              </span>

              <span className="
                text-[10px] font-mono
                text-secondary/50
              ">
                01 — 03
              </span>
            </div>

            <div className="flex flex-col">
              {focusAreas.map((area) => (
                <div
                  key={area.number}
                  className="
                    group
                    relative
                    border-t border-border/50
                    py-7 sm:py-9
                    transition-colors duration-300
                  "
                >
                  <div className="
                    flex items-start
                    justify-between gap-4
                  ">
                    <div className="flex items-start gap-5">

                      <span className="
                        pt-2
                        text-[10px] font-mono
                        text-accent/70
                      ">
                        {area.number}
                      </span>

                      <div>
                        <h3 className="
                          text-2xl sm:text-3xl
                          font-medium
                          tracking-[-0.045em]
                          text-primary
                          transition-colors duration-300
                          group-hover:text-accent
                        ">
                          {area.title}
                        </h3>

                        <p className="
                          mt-2
                          max-w-[32ch]
                          text-sm leading-relaxed
                          text-secondary/70
                        ">
                          {area.description}
                        </p>
                      </div>

                    </div>

                    <span className="
                      mt-2
                      text-lg
                      text-secondary/30
                      transition-all duration-300
                      group-hover:translate-x-1
                      group-hover:-translate-y-1
                      group-hover:text-accent
                    ">
                      ↗
                    </span>

                  </div>
                </div>
              ))}

              <div className="border-t border-border/50" />
            </div>

          </div>
        </div>

        {/* Current exploration strip */}
        <div className="
          mt-24
          border-t border-border/50
          pt-8
          flex flex-col
          gap-6
          sm:flex-row
          sm:items-center
          sm:justify-between
        ">

          <div>
            <p className="
              text-[10px] font-semibold
              uppercase tracking-[0.2em]
              text-secondary
            ">
              Currently exploring
            </p>

            <p className="
              mt-2 text-sm
              text-secondary/60
            ">
              Ideas, experiments and technical research.
            </p>
          </div>

          <div className="
            flex flex-wrap
            items-center gap-3
          ">
            {[
              "Creative coding",
              "Engineering research",
            ].map((item) => (
              <span
                key={item}
                className="
                  rounded-full
                  border border-border/60
                  px-4 py-2.5
                  text-xs font-medium
                  text-primary/80
                  transition-all duration-300
                  hover:border-accent/50
                  hover:text-accent
                "
              >
                {item}
              </span>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
