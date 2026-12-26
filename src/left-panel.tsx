
import {
  useEffect,
  useRef,
  useState,
  type MouseEvent,
} from "react";

type Anchor = {
  row: number;
  id: string;
  target: string;
  label: string;
};

const ANCHORS: Anchor[] = [
  { row: 2, id: "brand", target: "home", label: "Mahesh" },
  { row: 6, id: "home", target: "home-content", label: "Home" },
  { row: 10, id: "projects", target: "projects", label: "Projects" },
  { row: 14, id: "research", target: "research", label: "Research" },
  { row: 18, id: "education", target: "education", label: "Education" },
  { row: 22, id: "contact", target: "contact", label: "Contact" },
];

const FILLER_LETTERS = "ABDFGIJKLNOQSTUVWXYZ".split("");

const ANCHORS_BY_ROW = new Map(
  ANCHORS.map((anchor) => [anchor.row, anchor])
);

const SECTION_TO_ANCHOR: Record<string, string> = {
  home: "brand",
  "home-content": "home",
  projects: "projects",
  research: "research",
  education: "education",
  contact: "contact",
};

type LetterRow =
  | {
      type: "filler";
      letter: string;
    }
  | {
      type: "anchor";
      row: number;
      id: string;
      target: string;
      label: string;
    };

type LetterFlight = {
  update: (progress: number) => void;
  finish: () => void;
};

type NavigationTask = {
  cancel: () => void;
};

/* =========================================================
   ALPHABET GENERATION
   ========================================================= */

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

/* =========================================================
   SCROLL UTILITIES
   ========================================================= */

function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value));
}

function easeInOutCubic(t: number): number {
  return t < 0.5
    ? 4 * t * t * t
    : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function getScrollDestination(section: HTMLElement): number {
  const style = getComputedStyle(section);

  const marginTop =
    Number.parseFloat(style.scrollMarginTop) || 0;

  const documentTop =
    section.getBoundingClientRect().top + window.scrollY;

  const maximumScroll =
    document.documentElement.scrollHeight - window.innerHeight;

  return clamp(documentTop - marginTop, 0, maximumScroll);
}

/* =========================================================
   SHARED LETTER TRANSITION
   ========================================================= */

/**
 * Creates a temporary visual clone of the navigation M.
 *
 * The clone travels towards the hero M and scales to its
 * dimensions. The original letters remain hidden until
 * the scroll animation finishes.
 */

function createLetterFlight(
  source: HTMLElement,
  destination: HTMLElement,
  destinationScrollY: number
): LetterFlight | null {
  const start = source.getBoundingClientRect();
  const end = destination.getBoundingClientRect();

  if (
    start.width <= 0 ||
    start.height <= 0 ||
    end.width <= 0 ||
    end.height <= 0
  ) {
    return null;
  }

  const finalTop =
    end.top + window.scrollY - destinationScrollY;

  const scaleX = end.width / start.width;
  const scaleY = end.height / start.height;

  const sourceStyle = getComputedStyle(source);
  const targetStyle = getComputedStyle(destination);

  const clone = source.cloneNode(false) as HTMLElement;

  clone.removeAttribute("data-nav-initial");
  clone.textContent = "M";
  clone.setAttribute("aria-hidden", "true");

  Object.assign(clone.style, {
    position: "fixed",
    display: "block",

    left: `${start.left}px`,
    top: `${start.top}px`,

    width: `${start.width}px`,
    height: `${start.height}px`,

    margin: "0",
    padding: "0",

    fontFamily: targetStyle.fontFamily,
    fontSize: sourceStyle.fontSize,
    fontWeight: targetStyle.fontWeight,
    lineHeight: sourceStyle.lineHeight,
    letterSpacing: sourceStyle.letterSpacing,

    color: targetStyle.color,
    textAlign: "left",
    whiteSpace: "pre",

    transformOrigin: "top left",
    transform: "translate3d(0,0,0) scale(1,1)",

    zIndex: "99999",
    pointerEvents: "none",
    userSelect: "none",
    willChange: "transform",
  });

  document.body.appendChild(clone);

  const originalSourceVisibility = source.style.visibility;
  const originalTargetVisibility = destination.style.visibility;

  source.style.visibility = "hidden";
  destination.style.visibility = "hidden";

  return {
    update(progress: number) {
      const x = (end.left - start.left) * progress;
      const y = (finalTop - start.top) * progress;

      const currentScaleX = 1 + (scaleX - 1) * progress;
      const currentScaleY = 1 + (scaleY - 1) * progress;

      clone.style.transform = `
        translate3d(${x}px, ${y}px, 0)
        scale(${currentScaleX}, ${currentScaleY})
      `;
    },

    finish() {
      source.style.visibility = originalSourceVisibility;
      destination.style.visibility = originalTargetVisibility;

      clone.remove();
    },
  };
}

/* =========================================================
   LEFT PANEL
   ========================================================= */

export default function LeftPanel() {
  const [activeId, setActiveId] = useState("brand");

  const [rows, setRows] = useState<LetterRow[]>(() =>
    createRows(FILLER_LETTERS)
  );

  const navigationRef = useRef<NavigationTask | null>(null);

  /* -------------------------------------------------------
     INITIALIZATION AND SCROLL TRACKING
     ------------------------------------------------------- */

  useEffect(() => {
    setRows(createRows(shuffleLetters()));

    const updateFromHash = () => {
      const hash = window.location.hash.slice(1);

      if (hash && SECTION_TO_ANCHOR[hash]) {
        setActiveId(SECTION_TO_ANCHOR[hash]);
      }
    };

    updateFromHash();

    window.addEventListener("hashchange", updateFromHash);
    window.addEventListener("popstate", updateFromHash);

    // Observe the actual visible sections.
    const visibleSections = new Map<string, Element>();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            visibleSections.set(
              entry.target.id,
              entry.target
            );
          } else {
            visibleSections.delete(entry.target.id);
          }
        });

        const activationY = window.innerHeight * 0.32;

        const currentSection = [...visibleSections.entries()]
          .sort((a, b) => {
            const aRect = a[1].getBoundingClientRect();
            const bRect = b[1].getBoundingClientRect();

            const aDistance = Math.abs(
              (aRect.top + aRect.bottom) / 2 - activationY
            );

            const bDistance = Math.abs(
              (bRect.top + bRect.bottom) / 2 - activationY
            );

            return aDistance - bDistance;
          })[0];

        if (currentSection) {
          const nextId = SECTION_TO_ANCHOR[currentSection[0]];

          if (nextId) {
            setActiveId(nextId);
          }
        }
      },
      {
        rootMargin: "-25% 0px -65% 0px",
        threshold: 0,
      }
    );

    Object.keys(SECTION_TO_ANCHOR).forEach((id) => {
      const section = document.getElementById(id);

      if (section) observer.observe(section);
    });

    // Allow users to interrupt an ongoing navigation.
    const cancelOnUserInput = () => {
      navigationRef.current?.cancel();
    };

    const cancelOnScrollKey = (event: KeyboardEvent) => {
      if (
        [
          "ArrowUp",
          "ArrowDown",
          "PageUp",
          "PageDown",
          "Home",
          "End",
          " ",
        ].includes(event.key)
      ) {
        cancelOnUserInput();
      }
    };

    window.addEventListener(
      "wheel",
      cancelOnUserInput,
      { passive: true }
    );

    window.addEventListener(
      "touchstart",
      cancelOnUserInput,
      { passive: true }
    );

    window.addEventListener("keydown", cancelOnScrollKey);

    return () => {
      observer.disconnect();

      window.removeEventListener("hashchange", updateFromHash);
      window.removeEventListener("popstate", updateFromHash);

      window.removeEventListener("wheel", cancelOnUserInput);
      window.removeEventListener("touchstart", cancelOnUserInput);
      window.removeEventListener("keydown", cancelOnScrollKey);

      navigationRef.current?.cancel();
    };
  }, []);

  /* -------------------------------------------------------
     NAVIGATION
     ------------------------------------------------------- */

  const handleNavigation = (
    event: MouseEvent<HTMLAnchorElement>,
    anchor: Anchor
  ) => {
    event.preventDefault();

    const section = document.getElementById(anchor.target);

    if (!section) {
      console.warn(
        `[LeftPanel] Section not found: #${anchor.target}`
      );
      return;
    }

    // Cancel any previous navigation.
    navigationRef.current?.cancel();

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const destinationY = getScrollDestination(section);

    // Update the URL without triggering an abrupt native jump.
    const nextHash = `#${anchor.target}`;

    if (window.location.hash !== nextHash) {
      window.history.pushState(null, "", nextHash);
    }

    setActiveId(anchor.id);

    // Reduced-motion users get immediate navigation.
    if (reducedMotion) {
      window.scrollTo(0, destinationY);
      return;
    }

    const startY = window.scrollY;
    const distance = destinationY - startY;

    const duration = clamp(
      Math.abs(distance) * 0.38,
      560,
      1000
    );

    // Only the M entry performs the shared-letter flight.
    let flight: LetterFlight | null = null;

    if (anchor.id === "brand") {
      const source = document.querySelector<HTMLElement>(
        '[data-nav-initial="brand"]'
      );

      const destination = document.querySelector<HTMLElement>(
        "[data-hero-name-initial]"
      );

      if (source && destination) {
        flight = createLetterFlight(
          source,
          destination,
          destinationY
        );
      }
    }

    const root = document.documentElement;
    const previousScrollBehavior = root.style.scrollBehavior;

    // Prevent CSS scroll-smooth from interfering with our
    // requestAnimationFrame-controlled scroll.
    root.style.scrollBehavior = "auto";

    const startTime = performance.now();

    let frame = 0;
    let cancelled = false;

    const restore = () => {
      flight?.finish();
      root.style.scrollBehavior = previousScrollBehavior;

      if (navigationRef.current?.cancel === cancel) {
        navigationRef.current = null;
      }
    };

    const cancel = () => {
      if (cancelled) return;

      cancelled = true;

      cancelAnimationFrame(frame);
      restore();
    };

    navigationRef.current = { cancel };

    const animate = (now: number) => {
      if (cancelled) return;

      const progress = Math.min(
        (now - startTime) / duration,
        1
      );

      const eased = easeInOutCubic(progress);

      const currentY =
        startY + distance * eased;

      window.scrollTo(window.scrollX, currentY);

      // Keep the flying M in sync with the page scroll.
      flight?.update(eased);

      if (progress < 1) {
        frame = requestAnimationFrame(animate);
      } else {
        window.scrollTo(window.scrollX, destinationY);
        restore();
      }
    };

    frame = requestAnimationFrame(animate);
  };

  /* =======================================================
     RENDER
     ======================================================= */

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
            key={
              row.type === "anchor"
                ? row.id
                : `filler-${index}`
            }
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
                  blur-0

                  transition-[opacity,filter]
                  duration-300

                  group-hover:opacity-0
                  group-hover:blur-[2px]

                  group-focus-within:opacity-0
                  group-focus-within:blur-[2px]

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
                onClick={(event) =>
                  handleNavigation(event, row)
                }
                aria-label={row.label}
                aria-current={
                  activeId === row.id
                    ? "location"
                    : undefined
                }
                data-nav-item={row.id}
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
                {/* Permanent, enlarged initial */}
                <span
                  data-nav-initial={
                    row.id === "brand" ? "brand" : undefined
                  }
                  className={`
                    relative
                    z-10
                    shrink-0

                    text-[clamp(22px,3.65vh,28px)]
                    leading-none
                    font-semibold
                    text-accent

                    transition-[filter,opacity]
                    duration-300

                    ${
                      activeId === row.id
                        ? "drop-shadow-[0_0_8px_rgba(169,154,255,0.40)]"
                        : "opacity-85"
                    }
                  `}
                >
                  {row.label.charAt(0)}
                </span>

                {/* Suffix: directly attached to the initial */}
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
