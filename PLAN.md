# Portfolio — Implementation Plan

**Project:** Obsidian Signal  
**Plan version:** 1.0  
**Date:** 25 December 2026  
**Authority:** `/home/mahesh/Downloads/portfolio-blueprint.md` (v1.3) for design, layout and interaction decisions. This document records the reference audit, confirmed decisions, verified dependency facts and the build sequence.

---

## 1. Confirmed decisions

| Decision | Value | Source |
|---|---|---|
| Identity | Dark, editorial, technical, restrained | Blueprint §0, §4 |
| Structure | Single-page vertical scroll: Hero → Projects → Research → Education → Contact | Blueprint §3.1 |
| Navigation | Fixed narrow left rail, no top bar; five anchors `#home`, `#projects`, `#research`, `#education`, `#contact` | Blueprint §3.2 |
| Accent treatment | First letter of wordmark and each nav label in `#86A8C4` | Blueprint §3.2, §4.2 |
| Signature interaction | Left-to-right horizontal project bookshelf; first project open; hover/focus/tap switches active panel in place | Blueprint §5.7, §19.3 |
| Timeline signature | Continuous central spine with repeating upper-left → lower-right → upper-right → lower-left placement | Blueprint §5.8, §19.5 |
| Typography | Open Runde across the entire site | Blueprint §4.3 |
| 3D | Restrained React Three Fiber scene in Hero only; lazy-loaded, non-blocking | Blueprint §6 |
| Native stack | **Excluded.** GTK4, libadwaita and C++ are not in the website stack and get no dedicated section or showcase | User decision, 25 Dec 2026; Blueprint §14 |
| Version control | `https://github.com/Mahesh0002/Portfolio.git` (public, empty at init) | User request |

Direct consequences of the native exclusion: no native-app case study, no GTK/Adwaita token bridge, no C++ build tooling in this repository. The Apple design-analysis folder is still useful as a *design-principle* reference, not as a source of GTK code.

---

## 2. Verified stack and compatibility

Checked against npm registry on 25 December 2026 before scaffolding:

| Package | Registry version | Role | Note |
|---|---|---|---|
| `react` | 19.3.1 | UI | Blueprint §2.2 baseline |
| `react-router` / `@react-router/dev` | 8.5.5 | Framework Mode routing, prerendering | Verify current v8 framework-mode/Vite setup from official docs at scaffold time (Blueprint §16); do not copy v7 snippets blindly |
| `@react-three/fiber` | 9.8.2 | Three.js renderer | Stable line paired with React 19 (Blueprint §2.2); do not use R3F 10 alpha/beta |
| `three` | current stable | WebGL scenes | Install with `@types/three` |
| `tailwindcss` / `@tailwindcss/vite` | 4.3.5 | Utility styling + tokens | Tailwind v4 Vite plugin; no legacy `tailwind.config.js` patterns |
| `motion` | 15.0.3 | UI transitions, layout and scroll-linked motion | Use `motion/react` |
| `@fontsource/open-runde` | 5.3.1 | Self-hosted font | **Verified weights: 400, 500, 600, 700 only. No 300.** Import only those four; do not request 300 |
| `lucide-react` | current stable | Interface icons | Optional, restrained use |
| `pnpm` | available | Package manager | Lockfile committed |

Deferred (Blueprint §2.5): GSAP, full UI kit, global state library, CMS/database, WebGPU path, post-processing packages, custom cursor, command palette, contact form without delivery.

---

## 3. Visual system — tokens to implement

Source of truth: `src/styles/tokens.css`, mapped into Tailwind v4 `@theme` in `src/styles/globals.css`. No raw hex in components.

### 3.1 Colour

| Token | Hex | Usage |
|---|---|---|
| `--color-canvas` | `#0A0D11` | Main page background |
| `--color-surface` | `#121820` | Panels and raised areas |
| `--color-surface-raised` | `#1B2530` | Active panel, hover/focus surfaces |
| `--color-surface-inset` | `#0F141A` | Timeline wells, metadata regions |
| `--color-border` | `#29333E` | 1px separators and outlines |
| `--color-text-primary` | `#E8EDF1` | Headings, body |
| `--color-text-secondary` | `#A2ADB7` | Supporting copy |
| `--color-text-muted` | `#75818C` | Dates, indices, metadata |
| `--color-accent` | `#86A8C4` | Single brand accent, used sparingly |

Rules: no lime, violet, teal, amber or second chromatic accent; no large accent-filled surfaces; never colour alone for status. Verify WCAG 2.2 AA contrast before phase 2 exits.

### 3.2 Type scale (Open Runde only)

| Role | Weight | Starting size |
|---|---|---|
| Hero display / wordmark | 700 | clamp(2.75rem, 6vw, 5rem) |
| Section heading | 600 | clamp(1.75rem, 3vw, 2.5rem) |
| Project / card title | 600 | 1.25–1.5rem |
| Navigation, labels, controls | 500 | 0.875–0.9375rem |
| Body copy | 400 | 1rem, max 68–72ch |
| Metadata, dates, indices | 400 / 500 | 0.75–0.8125rem |

No 300 weight: it is not supplied by `@fontsource/open-runde@5.3.1`. Use size, tracking and muted neutral colour instead for lighter-feeling statements. Restrained monospace companion only for commit hashes and measurements. Never all-caps eyebrows or decorative numbered markers except where the content is genuinely sequential (bookshelf order, timeline chronology).

### 3.3 Geometry and motion

- Panel radius 16–20px; card radius 12–16px; controls 8–12px; book spines squarer (4–8px).
- Borders 1px `--color-border`; rare soft shadows; no default glass effect.
- Desktop rail width 96–124px target (rendered wordmark + minimal padding), gutter 48–80px, main max-width 1200–1320px, section separation 112–160px, mobile gutter 20–24px.
- Motion tokens `--motion-fast` (~160ms), `--motion-base` (~280ms), `--motion-slow` (~480ms), `--ease-out`; restrained width/opacity transition for bookshelf, no bounce; `prefers-reduced-motion` removes non-essential movement and caps 3D motion/disables pointer drift.

---

## 4. Reference-folder audit (Blueprint §13 — completed)

Audited `/home/mahesh/apple theme and design analysis/` on 25 December 2026.

### 4.1 Adopt — principles and machine-readable checks

| Reference | Use |
|---|---|
| `lollypop-cpp/design-rules.yaml` | Adapt the principle/check structure into a `docs/design-checks.md` and CI grep checks: one canonical token source, zero raw hex outside tokens, single `--border-focus` focus ring, hover-only controls = 0, reduced-motion override, stable allocations to prevent layout shift. Do **not** copy GTK/Adwaita rules. |
| `lollypop-cpp/design_smoke_checklist.md` | Model for a pre-release visual/accessibility smoke checklist in `docs/QA.md`. |
| `appleish-theme/check_contrast.py` | Adapt contrast verification to the Obsidian Signal palette during phase 2 (or a small script/test). |
| `README.md` §"Key Design Themes" | Two-layer separation idea applied as: static design tokens + dynamic active-section/project state. No ambient wallpaper accent extraction. |

### 4.2 Adapt — Apple HIG principles translated to web

| Reference | Translate to |
|---|---|
| `lollypop-cpp/Apple_HIG_Analysis.md`, `apple_design_philosophy_deep_dive.md` | Purpose (one job per panel), agency (no trapped flows, Escape/Back exits), clarity (plain copy, no backend jargon), familiarity (consistent labels and placement), craft (no clipped labels, real content stress test), delight (calm motion that supports reading). |
| `lollypop-cpp/component_state_matrix.md` | Document idle/hover/focus-visible/active/pressed/disabled states for `SideRail`, `ProjectSpine`, `ProjectDetailPanel`, `TimelineCard`, `ContactBlock`. |
| `appleish-theme/tokens.json` | Spacing scale rhythm (4px base, 8px component rhythm) and tabular numerals for dates/indices. **Reject** its font families and colour values. |

### 4.3 Reference only

- `downloads/*.png|jpg` — Apple Music dark-surface mood and artwork hierarchy only; no UI imitation.
- `lollypop-extension/WORK_CONTEXT.md`, `APPLE_UI_STATUS.md`, `macos-architecture/`, `FIREFOX_EFFICIENCY_PLAN.md` — background reading on visual density and state handling; not implementation inputs.

### 4.4 Reject for this portfolio

- All GTK3/GTK4, libadwaita, C++ and Python sources, shaders and CSS generators (`lollypop-cpp/src*`, `lollypop-extension/src/`, `appleish-theme/generate_*.py`, `*.css`).
- Adaptive wallpaper/artwork accent pipeline, dynamic accent theming, synced-lyrics and music-player patterns.
- Apple-specific type stack (SF Pro, Google Sans Flex, Adwaita Sans, Material Symbols) and its colour tokens.

---

## 5. Available frontend skills (audit)

| Skill | Classification | Mapping |
|---|---|---|
| `frontend-design` | **Adopt** (design review lens) | Use its two-pass plan/critique process before building sections. Its anti-default checklist reinforces the blueprint: no tracked-out all-caps labels, no generic "01/02/03" decoration where not sequential, no gradient washes, no `→` appended to every link, no scatter of fade-slide entrances. Where the blueprint explicitly pins a choice (dark graphite, steel-blue initial-letter accent, left rail, numbered spines), the blueprint wins. |
| `vercel-react-best-practices` | **Adapt** | Apply relevant rules to React/React Router code: `bundle-dynamic-imports` for the lazy Three.js scene, `bundle-barrel-imports`, `client-passive-event-listeners` for scroll/rail tracking, `rerender-derived-state-no-effect`, `render` hoisting of static JSX, `js-set-map-lookups` for active section/project lookup. Skip Next.js-specific `server-*` and `next/dynamic` rules. |
| `web-design-guidelines` | **Adopt** at QA phase 9 | Run `references/command.md` review against built components for accessibility, focus, contrast, pointer/keyboard parity and responsive behaviour. |

No overlap conflict: `frontend-design` guides visual choices, `vercel-react-best-practices` guides render/bundle efficiency, `web-design-guidelines` is the QA gate.

---

## 6. Repository layout

Follow Blueprint §9 with these clarifications:

```text
Portfolio/
├── .gitignore
├── PLAN.md                       # this document
├── README.md
├── public/
│   ├── fonts/                    # only if local woff2 needed beyond Fontsource
│   ├── images/
│   └── projects/
├── src/
│   ├── app/
│   │   ├── routes/               # root + home (+ optional project case study)
│   │   ├── layouts/              # rail + content shell
│   │   └── providers/            # reduced-motion / active-section if needed
│   ├── components/
│   │   ├── navigation/side-rail/
│   │   ├── project-bookshelf/
│   │   ├── timelines/
│   │   ├── research-entries/
│   │   ├── typography/
│   │   └── common/
│   ├── features/
│   │   ├── home/                 # HeroIntro, HeroScene
│   │   ├── projects/             # bookshelf wiring
│   │   ├── research/
│   │   ├── education/
│   │   └── contact/
│   ├── three/
│   │   ├── scenes/               # HeroScene only initially
│   │   ├── components/
│   │   └── materials/
│   ├── content/
│   │   ├── projects/             # typed TS data
│   │   ├── research/
│   │   └── education/
│   ├── hooks/                    # useActiveSection, useReducedMotion, useInView
│   ├── lib/                      # github timeline cache loader (build-time)
│   ├── styles/
│   │   ├── tokens.css            # single source of truth
│   │   ├── typography.css
│   │   └── globals.css           # Tailwind v4 @import + @theme mapping
│   └── types/
├── react-router.config.ts        # prerender/static strategy
├── vite.config.ts
├── tsconfig.json                 # strict: true
├── package.json
└── pnpm-lock.yaml
```

Architecture rules (Blueprint §9): routes compose features; content typed and separate from presentation; Three.js isolated and lazy-loaded; one `activeProjectId` state for the bookshelf; no global mutable state; no `any` without a documented reason; CSS tokens are the only source of visual values.

---

## 7. Content inventory — to supply before phase 1 exits

Blueprint §15 leaves final copy open. The reference folder contains only native GTK/C++/Python work, which is excluded by decision. Therefore the following must be provided or confirmed before real content is written:

1. Hero positioning statement (two or three lines) and current focus line.
2. 3–5 launch projects with real summaries, status, role, tech, dates, repo/demo links and curated commit milestones. Static/cached GitHub history only — never fetched on hover.
3. 2–4 research entries with question, method, state and finding.
4. Education milestones (4+ recommended to complete the four-position timeline cycle), with dates, institutions and short descriptions.
5. Contact email and professional links. No invented availability or response-time promises.

Until supplied, build phases 2–7 with accurately labelled placeholder data in `src/content/` and replace it before launch. Do not invent credentials, metrics or project authorship.

---

## 8. Implementation phases

Blueprint §12 order retained. Exit criteria are additive.

| Phase | Scope | Exit criteria |
|---|---|---|
| **0. Init + audit** | Git init, remote, `PLAN.md`, `.gitignore`, `README.md`, reference/skill audit | Repo initialised and pushed; blueprint §13 audit closed; stack versions verified |
| **1. Scaffold + content inventory** | React Router Framework Mode + Vite + TS strict + Tailwind v4 + Fontsource Open Runde + Motion; real content data types | Typed content exists; dev/build works; Open Runde 400/500/600/700 self-hosted |
| **2. Visual system** | `tokens.css`, `@theme` mapping, typography scale, focus ring, contrast check | All 9 colour tokens, no raw hex in components, WCAG AA contrast verified, skip link present |
| **3. Left navigation rail** | Fixed content-sized rail, monogram, first-letter accent, active-section tracking, mobile compact rail | All 5 anchors work via pointer, keyboard, touch; no top bar; visible focus |
| **4. Project bookshelf** | Ordered spines, first open by default, hover/focus/tap/arrow-key selection, shared `activeProjectId`, detail panel with curated commit timeline | Exactly one open panel; order never changes; mobile selector + full-width detail; no layout jump |
| **5. Research + Education** | Editorial research entries; central-spine alternating timeline with 4-position cycle | Cards stay on their assigned side while scrolling; mobile one-sided spine; readable without motion |
| **6. Page assembly** | Hero intro, section order, Contact + integrated footer, route metadata | Hero → Projects → Research → Education → Contact at all widths; no horizontal page overflow |
| **7. Motion + Three.js** | Restrained transitions; lazy `HeroScene` (dark geometry, fine connections, desaturated blue-grey, subtle pointer/scroll response) | Text paints before WebGL; DPR cap; pauses off-screen/hidden; reduced-motion and WebGL fallback tested |
| **8. Optional case studies** | Deep project routes only where content demands them | Shared rail/typography; direct URL and refresh work on host |
| **9. Quality + deploy** | `web-design-guidelines` review, a11y/contrast/reduced-motion/keyboard audit, Lighthouse/Core Web Vitals, SEO metadata/sitemap, production build | Blueprint §19.12 acceptance checklist passes; limitations documented |

### First implementation slice (Blueprint §12)

1. Narrow left rail with `M` monogram, first-letter accent and five anchors.
2. Bookshelf with three realistic projects, no animation first; verify geometry and information density.
3. Add hover, focus, keyboard and touch transitions.
4. Add detail content and curated GitHub commit timeline.
5. Build central-spine Education timeline with four-position cycle.
6. Add Research and complete vertical section sequence.
7. Add Hero Three.js visual last, only after the page works well without it.

---

## 9. Verification gates per phase

- **Functional:** all anchors, bookshelf selection modes, direct project URLs, external links, no hover-only content.
- **Visual:** tokens only, consistent Open Runde weight hierarchy, no second accent, checked at narrow mobile / large mobile / tablet / laptop / wide desktop.
- **Accessibility:** keyboard-only walkthrough, one canonical focus ring, skip link, semantic headings, reduced motion, WebGL-disabled fallback, WCAG 2.2 AA contrast.
- **Performance:** lazy 3D, no render off-screen or hidden tab, DPR cap, reserved media dimensions, check build output and Lighthouse.
- **Content:** real screenshots, accurate authorship, honest status labels, no fabricated metrics.

---

## 10. Git workflow

- Main branch: repository default (`main` once first commit is pushed).
- Commit per phase or meaningful component; Conventional Commit messages.
- No `node_modules`, build output, `.env`, editor state or large generated media in git.
- Keep `PLAN.md` updated when a decision materially changes; record changes in a short log at the bottom of this file.

---

## 11. Open decisions

1. Final hero statement and personal positioning.
2. Launch project set and order.
3. Education milestones and research entries.
4. Exact 3D scene concept and whether it appears on reduced-motion devices (static fallback mandatory).
5. Case studies in structured TypeScript data vs MDX.
6. Deployment provider and production domain.
7. Direct email link vs contact form with real delivery.

## 12. Change log

### 1.0 — 25 December 2026

- Initialised plan from Blueprint v1.3.
- Completed reference-folder and frontend-skill audit (§4, §5).
- Confirmed native GTK4/libadwaita/C++ exclusion per user decision (§1).
- Verified package versions and Open Runde available weights (§2, §3.2).
