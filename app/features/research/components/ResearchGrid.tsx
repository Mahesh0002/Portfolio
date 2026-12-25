
import { useMemo, useState } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  FlaskConical,
  GitBranch,
  Microscope,
  Search,
} from "lucide-react";

import { RESEARCH } from "../data/research";

/* =========================================================
   TYPES AND CONFIGURATION
   ========================================================= */

type FilterType = "all" | "in-progress" | "completed";

const FILTERS: { id: FilterType; label: string }[] = [
  { id: "all", label: "All research" },
  { id: "in-progress", label: "In progress" },
  { id: "completed", label: "Completed" },
];

const STATUS_STYLES: Record<string, string> = {
  "in-progress":
    "border-border bg-surface-raised text-secondary",

  completed:
    "border-accent/30 bg-accent/10 text-accent",
};

/* =========================================================
   REUSABLE COMPONENTS
   ========================================================= */

function StatusBadge({
  state,
  label,
}: {
  state: string;
  label: string;
}) {
  return (
    <span
      className={`
        inline-flex w-fit items-center gap-2
        rounded-full border
        px-3 py-1.5
        text-[10px] font-medium
        tracking-wide
        ${STATUS_STYLES[state] ?? "border-border text-secondary"}
      `}
    >
      <span
        className={`
          size-1.5 shrink-0 rounded-full
          ${state === "completed" ? "bg-accent" : "bg-secondary"}
        `}
      />
      {label}
    </span>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <span
      className="
        text-[10px] font-semibold
        uppercase tracking-[0.19em]
        text-secondary/65
      "
    >
      {children}
    </span>
  );
}

function ResearchField({
  number,
  label,
  value,
  featured = false,
}: {
  number: string;
  label: string;
  value: string;
  featured?: boolean;
}) {
  return (
    <div className="min-w-0">
      <div className="mb-4 flex items-center gap-3">
        <span className="font-mono text-[10px] text-accent/70">
          {number}
        </span>

        <SectionLabel>{label}</SectionLabel>
      </div>

      <p
        className={`
          leading-[1.85] text-secondary
          ${featured ? "text-sm sm:text-base" : "text-sm"}
        `}
      >
        {value}
      </p>
    </div>
  );
}

function FilterButton({
  label,
  count,
  active,
  onClick,
}: {
  label: string;
  count: number;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`
        inline-flex items-center gap-2.5
        rounded-full border
        px-4 py-2.5
        text-xs font-medium
        transition-all duration-300
        motion-reduce:transition-none

        focus-visible:outline
        focus-visible:outline-2
        focus-visible:outline-offset-4
        focus-visible:outline-accent

        ${
          active
            ? "border-accent/40 bg-accent/10 text-accent"
            : "border-border/60 text-secondary hover:border-accent/30 hover:text-primary"
        }
      `}
    >
      {label}

      <span
        className={`
          font-mono text-[10px]
          ${active ? "text-accent/70" : "text-secondary/50"}
        `}
      >
        {String(count).padStart(2, "0")}
      </span>
    </button>
  );
}

/* =========================================================
   FEATURED INVESTIGATION
   ========================================================= */

function FeaturedResearch({
  entry,
  index,
  total,
}: {
  entry: (typeof RESEARCH)[number];
  index: number;
  total: number;
}) {
  return (
    <article
      className="
        group relative isolate
        overflow-hidden
        rounded-2xl
        border border-border/60
        bg-surface-raised/60
        transition-all duration-500
        hover:border-accent/35
        hover:shadow-[0_20px_80px_rgba(0,0,0,0.16)]
        motion-reduce:transition-none
      "
    >
      {/* Atmospheric glow */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -right-32 -top-40
          size-[430px]
          rounded-full
          bg-accent/[0.055]
          blur-[110px]
          transition-opacity duration-500
          group-hover:opacity-150
        "
      />

      <div className="relative p-6 sm:p-9 lg:p-11">
        {/* Header */}
        <div className="
          mb-10
          flex flex-wrap items-center
          justify-between gap-4
        ">
          <div className="flex items-center gap-3">
            <span className="
              flex size-9 items-center justify-center
              rounded-xl border border-accent/20
              bg-accent/10 text-accent
            ">
              <FlaskConical size={17} />
            </span>

            <div>
              <p className="
                text-[10px] font-semibold
                uppercase tracking-[0.2em]
                text-secondary
              ">
                Research entry
              </p>

              <p className="mt-1 font-mono text-[10px] text-secondary/50">
                {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
              </p>
            </div>
          </div>

          <StatusBadge
            state={entry.state}
            label={entry.stateLabel}
          />
        </div>

        {/* Title */}
        <div className="mb-12 max-w-4xl">
          <h3 className="
            text-[clamp(1.8rem,4vw,3.25rem)]
            font-semibold
            leading-[1.12]
            tracking-[-0.055em]
            text-primary
            transition-colors duration-300
            group-hover:text-primary
          ">
            {entry.title}
          </h3>

          <div className="
            mt-6 h-px w-14
            bg-accent/60
            transition-all duration-500
            group-hover:w-24
          " />
        </div>

        {/* Question, Method, Finding */}
        <div className="
          grid grid-cols-1
          gap-9
          md:grid-cols-3
          md:gap-8
        ">
          <ResearchField
            number="01"
            label="Question"
            value={entry.question}
            featured
          />

          <ResearchField
            number="02"
            label="Method"
            value={entry.method}
            featured
          />

          <div className="
            border-accent/20
            md:border-l md:pl-8
          ">
            <ResearchField
              number="03"
              label="Finding"
              value={entry.finding}
              featured
            />
          </div>
        </div>

        {/* Footer */}
        <div className="
          mt-12
          flex items-center justify-between
          border-t border-border/50
          pt-5
        ">
          <span className="
            text-[10px] uppercase
            tracking-[0.17em]
            text-secondary/55
          ">
            Question · Method · Finding
          </span>

          <ArrowUpRight
            size={17}
            className="
              text-secondary/50
              transition-all duration-300
              group-hover:-translate-y-1
              group-hover:translate-x-1
              group-hover:text-accent
            "
          />
        </div>
      </div>
    </article>
  );
}

/* =========================================================
   RESEARCH ARCHIVE ENTRY
   ========================================================= */

function ArchiveEntry({
  entry,
  index,
}: {
  entry: (typeof RESEARCH)[number];
  index: number;
}) {
  return (
    <article
      className="
        group relative
        flex flex-col
        overflow-hidden
        rounded-xl
        border border-border/50
        bg-surface-raised/35
        p-6 sm:p-7

        transition-all duration-300
        hover:-translate-y-1
        hover:border-accent/35
        hover:bg-surface-raised/75

        motion-reduce:transform-none
        motion-reduce:transition-none
      "
    >
      {/* Top row */}
      <div className="
        mb-7 flex items-center
        justify-between gap-3
      ">
        <span className="
          font-mono text-[10px]
          tracking-wider text-accent/65
        ">
          RESEARCH / {String(index + 2).padStart(2, "0")}
        </span>

        <StatusBadge
          state={entry.state}
          label={entry.stateLabel}
        />
      </div>

      {/* Title */}
      <h3 className="
        text-xl sm:text-2xl
        font-semibold
        leading-snug
        tracking-[-0.04em]
        text-primary
      ">
        {entry.title}
      </h3>

      {/* Question */}
      <div className="mt-7">
        <SectionLabel>Question</SectionLabel>

        <p className="
          mt-2 text-sm
          leading-[1.8]
          text-secondary
        ">
          {entry.question}
        </p>
      </div>

      {/* Method */}
      <div className="mt-6 border-t border-border/40 pt-5">
        <SectionLabel>Method</SectionLabel>

        <p className="
          mt-2 text-sm
          leading-[1.8]
          text-secondary
        ">
          {entry.method}
        </p>
      </div>

      {/* Finding */}
      <div className="mt-auto border-t border-border/40 pt-5 mt-6">
        <SectionLabel>Finding</SectionLabel>

        <p className="
          mt-2 text-sm
          leading-[1.8]
          text-secondary
        ">
          {entry.finding}
        </p>
      </div>

      {/* Hover accent */}
      <div className="
        pointer-events-none absolute
        bottom-0 left-0
        h-[2px] w-0
        bg-accent/70
        transition-all duration-500
        group-hover:w-full
      " />
    </article>
  );
}

/* =========================================================
   MAIN RESEARCH COMPONENT
   ========================================================= */

export default function ResearchGrid() {
  const [activeFilter, setActiveFilter] =
    useState<FilterType>("all");

  const filteredEntries = useMemo(() => {
    if (activeFilter === "all") {
      return RESEARCH;
    }

    return RESEARCH.filter(
      (entry) => entry.state === activeFilter
    );
  }, [activeFilter]);

  const counts = {
    all: RESEARCH.length,
    "in-progress": RESEARCH.filter(
      (entry) => entry.state === "in-progress"
    ).length,
    completed: RESEARCH.filter(
      (entry) => entry.state === "completed"
    ).length,
  };

  const leadEntry = filteredEntries[0];
  const archiveEntries = filteredEntries.slice(1);

  return (
    <div className="
      relative isolate
      w-full overflow-hidden
      px-6 py-28
      sm:px-10 sm:py-32
      lg:px-14 lg:py-36
      xl:px-20
    ">
      {/* Background atmosphere */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -right-48 top-16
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

        {/* ================================================= */}
        {/* INTRODUCTION */}
        {/* ================================================= */}

        <header className="mb-20">
          <div className="
            mb-9 flex items-center gap-5
          ">
            <span className="
              text-[10px] font-semibold
              uppercase tracking-[0.24em]
              text-accent
            ">
              03 / Research & inquiry
            </span>

            <div className="h-px flex-1 bg-border/50" />

            <span className="
              hidden sm:block
              text-[10px] uppercase
              tracking-[0.18em]
              text-secondary/50
            ">
              Experiments · Ideas · Findings
            </span>
          </div>

          <div className="
            grid grid-cols-1
            gap-7
            lg:grid-cols-[1.1fr_0.65fr]
            lg:items-end
          ">
            <div>
              <p className="
                mb-5
                text-xs font-medium
                uppercase tracking-[0.19em]
                text-secondary
              ">
                Curiosity, investigation and experimentation
              </p>

              <h2 className="
                max-w-[12ch]
                text-[clamp(3.5rem,7vw,6.5rem)]
                font-semibold
                leading-[0.94]
                tracking-[-0.075em]
                text-primary
              ">
                Questions worth
                <span className="block text-accent">
                  exploring.
                </span>
              </h2>
            </div>

            <div className="lg:justify-self-end lg:pb-2">
              <p className="
                max-w-[42ch]
                text-sm sm:text-base
                leading-[1.9]
                text-secondary
              ">
                Investigations, experiments and ideas at the
                intersection of computation, engineering and
                creative exploration.
              </p>

              <div className="
                mt-6 flex items-center gap-3
                text-[10px] uppercase
                tracking-[0.17em]
                text-secondary/50
              ">
                <Microscope size={15} className="text-accent" />
                <span>
                  {String(RESEARCH.length).padStart(2, "0")} research entries
                </span>
              </div>
            </div>
          </div>
        </header>

        {/* ================================================= */}
        {/* FILTER BAR */}
        {/* ================================================= */}

        <div className="
          mb-10
          flex flex-col
          gap-5
          sm:flex-row
          sm:items-center
          sm:justify-between
        ">
          <div>
            <SectionLabel>Research archive</SectionLabel>

            <p className="mt-2 text-sm text-secondary/65">
              Browse investigations by their current status.
            </p>
          </div>

          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="Filter research entries"
          >
            {FILTERS.map((filter) => (
              <FilterButton
                key={filter.id}
                label={filter.label}
                count={counts[filter.id]}
                active={activeFilter === filter.id}
                onClick={() => setActiveFilter(filter.id)}
              />
            ))}
          </div>
        </div>

        {/* ================================================= */}
        {/* RESEARCH ENTRIES */}
        {/* ================================================= */}

        {filteredEntries.length > 0 ? (
          <div className="space-y-7">

            {/* First entry is visually emphasized */}
            <FeaturedResearch
              entry={leadEntry}
              index={0}
              total={filteredEntries.length}
            />

            {/* Remaining entries */}
            {archiveEntries.length > 0 && (
              <div>
                <div className="
                  mb-7 mt-16
                  flex items-center gap-4
                ">
                  <SectionLabel>More investigations</SectionLabel>

                  <div className="h-px flex-1 bg-border/40" />

                  <span className="
                    font-mono text-[10px]
                    text-secondary/50
                  ">
                    {String(archiveEntries.length).padStart(2, "0")} ENTRIES
                  </span>
                </div>

                <div className="
                  grid grid-cols-1
                  gap-5
                  md:grid-cols-2
                ">
                  {archiveEntries.map((entry, index) => (
                    <ArchiveEntry
                      key={entry.id}
                      entry={entry}
                      index={index}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="
            flex min-h-64 flex-col
            items-center justify-center
            rounded-2xl
            border border-dashed border-border
            px-6 text-center
          ">
            <Search size={25} className="mb-4 text-secondary/50" />

            <h3 className="text-lg font-medium text-primary">
              No investigations found
            </h3>

            <p className="mt-2 text-sm text-secondary">
              There are no research entries in this category yet.
            </p>

            <button
              type="button"
              onClick={() => setActiveFilter("all")}
              className="
                mt-5 text-sm
                font-medium text-accent
                hover:text-primary
              "
            >
              View all research
            </button>
          </div>
        )}

        {/* ================================================= */}
        {/* RESEARCH PROCESS */}
        {/* ================================================= */}

        <div className="
          mt-28
          border-t border-border/50
          pt-10
        ">
          <div className="
            mb-10 flex flex-col
            gap-3 sm:flex-row
            sm:items-end
            sm:justify-between
          ">
            <div>
              <SectionLabel>A framework for exploration</SectionLabel>

              <h3 className="
                mt-3 text-2xl sm:text-3xl
                font-semibold
                tracking-[-0.045em]
                text-primary
              ">
                From curiosity to understanding.
              </h3>
            </div>

            <span className="
              text-xs text-secondary/60
            ">
              How an investigation takes shape.
            </span>
          </div>

          <div className="
            grid grid-cols-1
            gap-0
            sm:grid-cols-3
          ">
            {[
              {
                number: "01",
                title: "Question",
                description:
                  "Identify a problem, observation or idea worth investigating.",
                icon: Search,
              },
              {
                number: "02",
                title: "Method",
                description:
                  "Choose an approach, develop experiments and examine the evidence.",
                icon: GitBranch,
              },
              {
                number: "03",
                title: "Finding",
                description:
                  "Evaluate what the investigation reveals and what remains unknown.",
                icon: FlaskConical,
              },
            ].map((step) => {
              const Icon = step.icon;

              return (
                <div
                  key={step.number}
                  className="
                    group border-t border-border/50
                    py-7 pr-6
                    sm:pr-8
                    sm:py-8
                  "
                >
                  <div className="
                    mb-6 flex items-center
                    justify-between
                  ">
                    <span className="
                      font-mono text-xs
                      text-accent/70
                    ">
                      {step.number}
                    </span>

                    <Icon
                      size={19}
                      className="
                        text-secondary/60
                        transition-colors duration-300
                        group-hover:text-accent
                      "
                    />
                  </div>

                  <h4 className="
                    text-lg font-semibold
                    tracking-tight text-primary
                  ">
                    {step.title}
                  </h4>

                  <p className="
                    mt-2 max-w-[30ch]
                    text-sm leading-relaxed
                    text-secondary/70
                  ">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Closing detail */}
        <div className="
          mt-20
          flex items-center gap-3
          border-t border-border/50
          pt-7
        ">
          <ArrowDownRight
            size={16}
            className="text-accent/70"
          />

          <span className="
            text-[10px] uppercase
            tracking-[0.19em]
            text-secondary/50
          ">
            Research is an ongoing process
          </span>
        </div>

      </div>
    </div>
  );
}
