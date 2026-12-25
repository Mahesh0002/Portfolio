
import { useEffect, useState } from "react";

type Anchor = {
  row: number;
  id: string;
  target: string;
  label: string;
};

const ANCHORS: Anchor[] = [
  { row: 2, id: "brand", target: "home", label: "Mahesh" },
  { row: 6, id: "home", target: "home", label: "Home" },
  { row: 10, id: "projects", target: "projects", label: "Projects" },
  { row: 14, id: "research", target: "research", label: "Research" },
  { row: 18, id: "education", target: "education", label: "Education" },
  { row: 22, id: "contact", target: "contact", label: "Contact" },
];

const FILLER_LETTERS = "ABDFGIJKLNOQSTUVWXYZ".split("");

const ANCHORS_BY_ROW = new Map(
  ANCHORS.map((anchor) => [anchor.row, anchor])
);

type LetterRow =
  | {
      type: "filler";
      letter: string;
    }
  | {
      type: "anchor";
      id: string;
      target: string;
      label: string;
    };

function shuffleLetters(): string[] {
  const letters = [...FILLER_LETTERS];

  for (let i = letters.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [letters[i], letters[j]] = [letters[j], letters[i]];
  }

  return letters;
}

function createRows(letters: string[]): LetterRow[] {
  let fillerIndex = 0;

  return Array.from({ length: 26 }, (_, index) => {
    const anchor = ANCHORS_BY_ROW.get(index);

    if (anchor) {
      return {
        type: "anchor" as const,
        ...anchor,
      };
    }

    return {
      type: "filler" as const,
      letter: letters[fillerIndex++],
    };
  });
}

export default function LeftPanel() {
  const [activeId, setActiveId] = useState("home");

  // Deterministic initial layout for SSR compatibility.
  const [rows, setRows] = useState<LetterRow[]>(() =>
    createRows(FILLER_LETTERS)
  );

  useEffect(() => {
    // Randomize the filler letters once after mounting.
    setRows(createRows(shuffleLetters()));

    const updateActive = () => {
      const hash = window.location.hash.slice(1);

      setActiveId(
        ANCHORS.some(
          (item) => item.id !== "brand" && item.target === hash
        )
          ? hash
          : "home"
      );
    };

    updateActive();

    window.addEventListener("hashchange", updateActive);

    return () => {
      window.removeEventListener("hashchange", updateActive);
    };
  }, []);

  const handleClick = (target: string) => {
    setActiveId(target);
  };

  return (
    <nav
      aria-label="Primary navigation"
      className="
        group
        fixed inset-y-0 left-0 z-[60]

        w-[var(--rail-width)]
        hover:w-[140px]
        focus-within:w-[140px]

        overflow-visible

        border-r border-transparent
        hover:border-border/50
        focus-within:border-border/50

        bg-transparent
        hover:bg-canvas/95
        focus-within:bg-canvas/95

        hover:backdrop-blur-xl
        focus-within:backdrop-blur-xl

        transition-[width,background-color,border-color,backdrop-filter]
        duration-500
        ease-[cubic-bezier(0.22,1,0.36,1)]

        motion-reduce:transition-none
      "
    >
      {/* ============================================= */}
      {/* FIXED ALPHABET COLUMN                         */}
      {/* ============================================= */}

      <div
        className="
          absolute
          inset-y-[10px]
          left-[50px]
          right-[10px]

          flex
          flex-col
          items-start
          justify-between
        "
      >
        {rows.map((row, index) => (
          <div
            key={row.type === "anchor" ? row.id : `filler-${index}`}
            className="
              relative
              flex
              h-[14px]
              shrink-0
              items-center
              justify-start
              leading-none
            "
          >
            {/* Decorative letters */}
            {row.type === "filler" && (
              <span
                aria-hidden="true"
                className="
                  pointer-events-none
                  select-none
                  text-xs
                  font-normal
                  leading-none
                  text-primary
                  opacity-60

                  transition-opacity
                  duration-300

                  group-hover:opacity-0
                  group-focus-within:opacity-0

                  motion-reduce:transition-none
                "
              >
                {row.letter}
              </span>
            )}

            {/* Main navigation anchors */}
            {row.type === "anchor" && (
              <a
                href={`#${row.target}`}
                onClick={() => handleClick(row.target)}
                aria-label={row.label}
                aria-current={
                  row.id !== "brand" &&
                  activeId === row.target
                    ? "location"
                    : undefined
                }
                className="
                  relative
                  inline-flex
                  items-baseline
                  gap-0

                  whitespace-nowrap
                  text-sm
                  leading-none
                  tracking-tight

                  focus-visible:outline
                  focus-visible:outline-2
                  focus-visible:outline-accent
                  focus-visible:outline-offset-4
                  focus-visible:rounded-sm
                "
              >
                {/* Permanent initial letter */}
                <span
                  className="
                    relative
                    z-10
                    shrink-0
                    font-semibold
                    text-accent
                  "
                >
                  {row.label.charAt(0)}
                </span>

                {/* Suffix: attached directly to the initial */}
                <span
                  className="
                    inline-block
                    max-w-0
                    overflow-hidden
                    whitespace-nowrap

                    font-medium
                    text-white
                    opacity-0

                    transition-[max-width,opacity]
                    duration-500
                    ease-[cubic-bezier(0.22,1,0.36,1)]

                    group-hover:max-w-[8ch]
                    group-hover:opacity-100

                    group-focus-within:max-w-[8ch]
                    group-focus-within:opacity-100

                    motion-reduce:transition-none
                  "
                >
                  {row.label.slice(1)}
                </span>
              </a>
            )}
          </div>
        ))}
      </div>
    </nav>
  );
}
