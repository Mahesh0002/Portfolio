import { useState } from "react";
import { motion, AnimatePresence, cubicBezier } from "motion/react";

import { PROJECTS, type Project } from "../data/projects";

const STATUS_STYLES: Record<string, string> = {
  shipped: "bg-accent/10 text-accent border border-accent/30",
  research: "bg-surface-raised text-secondary border border-border",
  "in-progress": "bg-surface-raised text-secondary border border-border",
};

const EASE = cubicBezier(0.23, 1, 0.32, 1);
const CONTENT_TRANSITION = { duration: 0.35, ease: EASE };

const GITHUB_ICON = (
  <svg fill="currentColor" viewBox="0 0 24 24" aria-hidden="true" className="w-4 h-4">
    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C-4.422 18.27-3.815 18.54-3.815 18.54 4.597 20.285 8.064 19.56 10.15 19.23c0.607-0.17 1.062-0.627 1.062-0.627 0.768-0.847 1.32-1.437 1.32-1.437 0.955-0.641 1.485-1.421 1.485-1.421 0.493-0.974 0.236-1.595-0.365-2.003-1.13-0.246-2.167-0.565-2.167-0.565-1.762-0.138-2.95-1.293-2.95-1.293-2.144-0.485 1.444-1.632 2.51-1.168 0.254-0.499 0.887-1.432 1.584-1.825-1.406-0.261-2.902-0.583-2.902-0.583-2.298-1.462 0.054-1.834 1.438-1.834 2.273 1.195 0.428 2.129 1.177 2.129 1.177 1.397 0.146 2.347 0.988 2.347 0.988 0.673 0.845 1.174 1.842 1.174 1.842 0.395-0.195 0.762-0.655 0.988-1.268-2.73-0.404-5.595-1.527-5.595-7.12 0-1.573 0.559-2.858 1.479-3.868-0.149-0.364-0.638-1.576 0.082-3.286 0 0 1.206-0.388 3.942 1.64a15.4 15.4 0 0 1 4.043-0.877c0.852 0 1.705 0.116 2.556 0.345 1.286-2.029 1.94-4.323 1.94-4.323 1.266-0.878 2.72-1.204 4.138-0.883 1.374 0.307 2.358 1.028 2.358 1.028 1.004 1.499 1.499 3.414 0.969 6.077-2.362 0.436-4.613 0.834-6.846 1.158 0.27-1.393 1.223-2.627 2.438-2.627 1.115 0 2.045 0.735 2.045 1.64 0 0.953-0.021 1.951-0.078 3.042 1.577-0.547 3.268-0.847 5.022-0.847 4.249 0 7.698-3.456 7.698-7.695 0-4.182-2.907-7.59-6.603-7.59z" />
  </svg>
);

const DEMO_ICON = (
  <svg fill="currentColor" viewBox="0 0 24 24" aria-hidden="true" className="w-4 h-4">
    <path d="M19.425 0H1.574A1.574 1.574 0 0 0 0 1.575v20.849a1.574 1.574 0 0 0 1.574 1.575h17.851a1.574 1.574 0 0 0 1.575-1.575V1.575A1.574 1.574 0 0 0 19.425 0m-6.612.966q-.663 0-1.328.182l-.614.203a5 5 0 0 0-1.33-.123c-1.794 0-3.227 1.029-3.774 2.34l-.385.977c-0.18 0.461-0.447 1.003-0.801 1.571l-1.275 2.035c-0.708 1.127-1.079 2.27-1.079 3.392 0 1.122 0.37 2.266 1.08 3.392l1.275 2.035c0.354 0.567 0.621 1.109 0.801 1.571l0.385.977c0.548 1.311 1.98 2.34 3.774 2.34q0.814 0 1.632-0.246l0.614-0.203q0.665-0.182 1.328-0.182 1.497 0 2.491 1.099l0.97-0.971q-0.997-1.102-2.492-1.099m2.625 15.286v11.133a1.574 1.574 0 0 1-1.575 1.575H13.11a1.574 1.574 0 0 1-1.574-1.575v-11.13q0-0.857 0.638-1.439t1.573-0.536q0.855 0 1.495 0.536t0.634 1.439m-0.578-11.557v11.557a1.574 1.574 0 0 0 1.575 1.575h1.574a1.574 1.574 0 0 0 1.575-1.575V3.695a1.574 1.574 0 0 0-1.575-1.575H16.28a1.574 1.574 0 0 0-1.575 1.574v0.001zm0-11.557v-2.011q0-0.857-0.638-1.439t-1.573-0.536q-0.855 0-1.495 0.536t-0.634 1.439v2.011q0 0.856 0.634 1.439t1.495 0.536q0.856 0 1.573-0.536t0.638-1.439m10.195 17.023q0 0.469-0.416 0.791t-1.126 0.323h-3.324q-0.711 0-1.126-0.323t-0.416-0.791v-17.58q0-0.469 0.416-0.791t1.126-0.323h3.324q0.711 0 1.126 0.323t0.416 0.791v17.58z" />
  </svg>
);

const API_ICON = (
  <svg fill="currentColor" viewBox="0 0 24 24" aria-hidden="true" className="w-4 h-4">
    <path d="M12 2c5.523 0 10 4.477 10 10s-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2m0 2a8 8 0 0 0-8 8c0 3.528 2.273 6.528 5.475 7.747v-4.766H9.8v-2.167h2.392v2.167h1.826v-2.167c0-1.794 1.144-2.737 2.62-2.737 1.48 0 2.438 0.955 2.438 1.997v2.253h-1.495c-1.292 0-1.572 0.697-1.572 1.457v2.043h2.22l-0.493 2.167h-1.727v4.766c3.202-1.22 5.475-4.22 5.475-7.747 0-4.422-3.578-8-8-8z" />
  </svg>
);

const LINK_STYLE =
  "inline-flex items-center gap-2 px-3.5 py-2 rounded-md bg-surface-raised border border-border text-sm text-primary hover:bg-surface hover:border-accent transition-colors duration-150";

export default function ProjectsBookshelf() {
  const [activeId, setActiveId] = useState(PROJECTS[0].id);

  return (
    <div className="pt-24 pb-32">
      <div className="px-8">
        <h2 className="text-section mb-12">
          <span className="accent-letter">P</span>rojects
        </h2>

        {/* Bookshelf — vertical spines that open on hover/focus/tap */}
        <div
          className="flex items-stretch gap-3 overflow-x-auto pb-8 scrollbar-hide"
          role="navigation"
          aria-label="Project spines"
        >
          {PROJECTS.map((project) => (
            <ProjectSpine
              key={project.id}
              project={project}
              isActive={activeId === project.id}
              onSelect={() => setActiveId(project.id)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function ProjectSpine({
  project,
  isActive,
  onSelect,
}: {
  project: Project;
  isActive: boolean;
  onSelect: () => void;
}) {
  const initial = project.title.charAt(0).toUpperCase();

  return (
    <motion.div
      whileHover={!isActive ? { scale: 1.025, transition: { duration: 0.3, ease: EASE } } : undefined}
      whileTap={!isActive ? { scale: 0.98, transition: { duration: 0.15, ease: EASE } } : undefined}
      onMouseEnter={onSelect}
      onFocus={onSelect}
      onClick={onSelect}
      tabIndex={0}
      role="button"
      aria-label={`Open ${project.title}`}
      aria-pressed={isActive}
      className={`shrink-0 rounded-xl border p-6 overflow-hidden transition-[width,background-color,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] flex flex-col ${
        isActive
          ? "w-[min(640px,78vw)] h-[640px] border-accent/50 bg-surface shadow-xl text-left"
          : "w-32 h-[640px] border-border bg-surface-raised"
      }`}
    >
      <AnimatePresence mode="wait" initial={false}>
        {!isActive ? (
          <motion.div
            key="spine"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: EASE }}
            className="relative flex-1 w-full overflow-hidden"
          >
            <span
              className="absolute left-1/2 top-1/2 text-base font-semibold accent-letter tracking-tight"
              style={{ transform: "translate(-50%, -50%) rotate(-90deg)", whiteSpace: "nowrap" }}
            >
              {project.title}
            </span>
          </motion.div>
        ) : (
          <motion.div
            key="detail"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={CONTENT_TRANSITION}
            className="flex flex-col gap-4 w-full h-full overflow-y-auto"
          >
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`text-meta font-medium inline-flex items-center gap-2 rounded-full px-3 py-1 ${
                  STATUS_STYLES[project.status]
                }`}
              >
                {project.statusLabel}
              </span>
              <span className="text-sm text-secondary">{project.role}</span>
            </div>

            <h3 className="text-2xl font-bold tracking-tight">
              <span className="accent-letter">{initial}</span>{project.title.slice(1)}
            </h3>

            <p className="text-base text-secondary leading-relaxed">{project.summary}</p>

            <div className="flex flex-col gap-2">
              <span className="text-sm text-secondary">Tech</span>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1.5 rounded-md bg-surface-inset border border-border text-sm text-secondary"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-auto pt-4 border-t border-border/50 flex flex-col gap-3">
              <span className="text-sm text-secondary">{project.dates}</span>
              <div className="flex flex-wrap gap-3">
                {project.repo && (
                  <a href={project.repo} target="_blank" rel="noopener noreferrer" className={LINK_STYLE}>
                    {GITHUB_ICON}
                    Repo
                  </a>
                )}
                {project.demo && (
                  <a href={project.demo} target="_blank" rel="noopener noreferrer" className={LINK_STYLE}>
                    {DEMO_ICON}
                    Demo
                  </a>
                )}
                {project.api && (
                  <a href={project.api} target="_blank" rel="noopener noreferrer" className={LINK_STYLE}>
                    {API_ICON}
                    API
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
