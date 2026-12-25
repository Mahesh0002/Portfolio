
import ProjectsBookshelf from "../app/features/projects/components/ProjectsBookshelf";

export default function Projects() {
  return (
    <section
      id="projects"
      className="
        relative isolate
        w-full overflow-hidden
        scroll-mt-20
        border-t border-border/30
        px-6 py-28
        sm:px-10 sm:py-32
        lg:px-14 lg:py-36
        xl:px-20
      "
    >
      {/* Atmospheric illumination */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute -right-48 top-20
          size-[550px]
          rounded-full
          bg-accent/[0.035]
          blur-[140px]
        "
      />

      <div className="
        relative mx-auto
        w-full max-w-[var(--content-max-width)]
      ">

        {/* Section introduction */}
        <header className="mb-20">

          <div className="mb-8 flex items-center gap-5">
            <span className="
              text-[10px] font-semibold
              uppercase tracking-[0.24em]
              text-accent
            ">
              02 / Selected work
            </span>

            <div className="h-px flex-1 bg-border/50" />

            <span className="
              hidden sm:block
              text-[10px] uppercase
              tracking-[0.18em]
              text-secondary/50
            ">
              Projects & experiments
            </span>
          </div>

          <div className="
            grid grid-cols-1
            gap-6
            lg:grid-cols-[1fr_0.65fr]
            lg:items-end
          ">
            <h2 className="
              max-w-[12ch]
              text-[clamp(3.5rem,7vw,6.5rem)]
              font-semibold
              leading-[0.92]
              tracking-[-0.075em]
              text-primary
            ">
              Things I've
              <span className="block text-accent">
                built.
              </span>
            </h2>

            <p className="
              max-w-[42ch]
              text-sm sm:text-base
              leading-[1.9]
              text-secondary
              lg:justify-self-end
            ">
              A collection of projects, experiments and ideas
              brought to life through code, research and
              continuous exploration.
            </p>
          </div>

        </header>

        {/* Bookshelf */}
        <div className="relative">

          {/* Shelf ambience */}
          <div
            aria-hidden="true"
            className="
              pointer-events-none
              absolute -inset-x-8 inset-y-0
              bg-[radial-gradient(ellipse_at_50%_55%,rgba(145,155,255,0.045),transparent_70%)]
            "
          />

          <div className="relative min-w-0">
            <ProjectsBookshelf />
          </div>

        </div>

        {/* Bottom editorial detail */}
        <div className="
          mt-20
          flex flex-col gap-4
          border-t border-border/50
          pt-7
          sm:flex-row
          sm:items-center
          sm:justify-between
        ">
          <span className="
            text-[10px] uppercase
            tracking-[0.2em]
            text-secondary/50
          ">
            A continuously evolving collection
          </span>

          <span className="
            text-xs text-secondary/60
          ">
            Research · Engineering · Creative experiments
          </span>
        </div>

      </div>
    </section>
  );
}
