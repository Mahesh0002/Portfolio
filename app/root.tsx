import { Outlet, useLocation } from "react-router";
import { useState } from "react";

import "../src/styles/globals.css";
import "../src/styles/tokens.css";
import "../src/styles/typography.css";

const SECTIONS = [
  { id: "home", label: "Home" },
  { id: "projects", label: "Projects" },
  { id: "research", label: "Research" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

const MONOGRAM = "M";

export default function Root() {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const activeId =
    location.pathname === "/" || location.pathname.startsWith("/#")
      ? "home"
      : SECTIONS.find((section) => location.hash === `#${section.id}`)?.id ??
        "home";

  return (
    <div className="relative min-h-screen">
      {/* Skip-to-content link */}
      <a
        href="#home"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:bg-surface-raised focus:text-accent focus:px-4 focus:py-2 focus:rounded focus:border border-accent"
      >
        Skip to content
      </a>

      {/* Left rail */}
      <aside
        className="fixed inset-y-0 left-0 z-40 flex flex-col items-center"
        style={{ width: `var(--rail-width)` }}
      >
        <div className="flex flex-col items-center gap-4 pt-8 pb-8 px-3 w-full">
          <a
            href="#home"
            className="flex items-center gap-2"
            aria-label={`Home — ${MONOGRAM}`}
          >
            <span className="text-base font-bold tracking-tight accent-letter">
              {MONOGRAM}
            </span>
            <span className="text-sm font-medium text-secondary">ahesh</span>
          </a>
          <nav className="flex flex-col w-full gap-1 px-3">
            {SECTIONS.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className={`flex items-center gap-2 px-3 py-2 text-sm rounded-md transition-colors duration-150 ${
                  activeId === section.id
                    ? "bg-surface-raised text-primary"
                    : "text-secondary hover:text-primary hover:bg-surface-inset"
                }`}
                data-section={section.id}
              >
                <span className={`font-medium accent-letter ${activeId === section.id ? "text-accent" : ""}`}>
                  {section.label.charAt(0)}
                </span>
                <span>{section.label.slice(1)}</span>
              </a>
            ))}
          </nav>
        </div>
      </aside>

      {/* Main content — starts after rail, document scrolls normally */}
      <main className="relative z-10 min-h-screen pt-8 pb-12 pl-[var(--rail-width)] pr-8">
        <Outlet context={{ mobileOpen, setMobileOpen }} />
      </main>
    </div>
  );
}
