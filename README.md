<p align="center">
  <img src="./.github/readme-assets/signal.gif" alt="Animated signal / product visual for letvler-eye" width="100%" />
</p>

<h1 align="center">letvler-eye</h1>

<p align="center"><strong>A client-side React + Vite TypeScript single-page application that provides a cinematic, scroll-driven landing and a gamified set of eye-training modules (speed reading referenced). The app uses GSAP for animations, Three.js for particle/3D backgrounds, audio via the Web Audio API, and Zustand for client persistence.</strong></p>

<p align="center"><code>REPO//SIGNAL</code> · <code>SIGNAL / PRODUCT</code> · <code>LOOPING README EXPERIENCE</code></p>

## Live signal

| Lens | Readout |
| --- | --- |
| Portfolio lane | **SIGNAL / PRODUCT** |
| Code surface | **43** tracked files observed |
| Primary materials | **React TSX, TypeScript, JSON, JavaScript** |
| Verification | **0** test-related files observed |

> A moving scan of the project surface. The animated frame above is a lightweight visual signature; the sections below remain the source of truth for implementation details.

## Motion map

`SIGNAL` → `SHAPE` → `RELEASE`

Use the animated banner as the first signal, then move into the implementation dossier. The recommended next step is to verify the documented setup command against the repository scripts before extending the project.

<details open>
<summary><strong>Open the full project dossier</strong></summary>

## Overview
letvler-eye (folder name VisionX in the supplied source) is a front-end SPA focused on a polished UX: a cinematic landing experience that leads into interactive modules and a dashboard with gamification (XP, streaks, ranks). The codebase is TypeScript + React (Vite) with Tailwind-based styles, reusable components, custom hooks, and a client-only persistent store.

## What it does
- Presents a scroll-driven cinematic landing (GSAP + ScrollTrigger) and a dashboard with module cards.
- Tracks per-user progress (XP, streaks, module stats) in client-side persistent state (Zustand + persist).
- Provides a Speed Reading module / hook (RSVP technique referenced) and utilities for Web Audio cues.
- Renders animated/particle backgrounds (Three.js) and includes reusable UI components (GlowCard, dashboard UI).
- Offers hooks and utilities such as useWPM, useLocalStorage, and an encapsulated audio engine.

## Key capabilities
- Cinematic scroll-driven landing using GSAP and ScrollTrigger.
- Interactive dashboard with gamification: XP, streaks, ranks.
- Speed Reading support (RSVP-style training referenced).
- Client persistence via Zustand (localStorage).
- Audio cues implemented with Web Audio API.
- Three.js particle/3D backgrounds for ambient visuals.
- Tailwind CSS plus custom global styles and animation utilities.
- Utility helpers and hooks to simplify component logic.

## Technology
Primary technologies (as observed in the repository and package.json):
- React 18 (TypeScript)
- Vite
- Zustand (+ persist middleware)
- GSAP (ScrollTrigger)
- Three.js
- Tailwind CSS
- Lucide React (icons)
- Web Audio API
- TypeScript
- ESLint (script present)
- Node.js tooling (devDependencies)

## Repository structure
Top-level files present:
- README.md (this file)
- index.html
- package.json (scripts and dependencies)
- package-lock.json
- postcss.config.js
- tailwind.config.js
- tsconfig.json
- tsconfig.node.json
- vite.config.ts
- src/ (source code)

Observed src/ organization (high level):
- src/components/ — landing, dashboard, modules, shared components
- src/hooks/ — custom hooks (useAudio, useWPM, useLocalStorage, etc.)
- src/store/ — Zustand store (note: one store file is truncated; see notes)
- src/styles/ — globals.css, animations.css, design tokens
- src/utils/ — helpers (cn, formatters)
- src/router.tsx and route-aware components

(For exact file listing, inspect the repo tree in your clone or on GitHub.)

## Getting started
The repository contains a package.json with development/build/lint scripts. The package.json defines these scripts:
- dev: vite
- build: tsc && vite build
- preview: vite preview
- lint: eslint . --ext ts,tsx --report-unused-disable-directives --max-warnings 0

Dependencies and devDependencies are declared in package.json (React, react-router-dom, zustand, gsap, three, tailwindcss, vite, TypeScript, ESLint, etc.). The repository does not contain an explicit step-by-step installation guide in the supplied evidence; consult package.json and top-level config files to run or inspect the project locally.

To inspect how to start or build the app, open:
- package.json (scripts & deps)
- vite.config.ts
- tsconfig.json
- tailwind.config.js
- postcss.config.js

## Configuration
Files that define build and runtime behavior (present in repository):
- package.json — scripts, dependencies, devDependencies
- vite.config.ts — Vite configuration (present)
- tsconfig.json / tsconfig.node.json — TypeScript configuration
- tailwind.config.js — Tailwind configuration
- postcss.config.js — PostCSS configuration
- src/styles/globals.css and animations.css — global styling

No environment-variable configuration or server-side configuration is evident in the supplied manifests.

## Development and quality notes
Notable issues and current gaps discovered in the provided source:
- A critical store implementation is truncated: src/store/useStore.ts ends mid-statement (the line "const { xp } = ge" indicates an incomplete/invalid file). This will break builds/runtime until completed.
- Several module components referenced by routes (SpeedReading, FocusLock, etc.) are referenced but not present in the supplied dossier; router imports may fail unless placeholders are added or missing files restored.
- No test files or test framework configuration are present in the supplied evidence.
- No CI/CD configuration files were observed.
- ESLint is invoked by a script in package.json, but no ESLint config file was included in the supplied evidence.
- TypeScript build is invoked via "tsc" as part of the build script; the audit noted tsconfig may use "noEmit": true (verify in tsconfig.json).

Suggested near-term contributor tasks (based on repository evidence):
- Complete and fix src/store/useStore.ts (implement calculateRank and fix the truncated line).
- Verify router targets exist or add safe fallbacks / lazy placeholders for missing module components.
- Add ESLint configuration if you plan to use the lint script.
- Add a minimal test setup (Vitest/Jest) and smoke tests for landing/dashboard to catch regressions.

## Safety and responsible use
- Persisted state uses localStorage (via Zustand persist). Do not store sensitive data in the client-side persisted store; localStorage is not secure.
- Web Audio API and window-dependent APIs are used without guarding for non-browser contexts in some hooks — add defensive checks if you plan to render or test outside a browser.
- No Content Security Policy or server headers are present in the supplied static files; hosting should consider CSP and other headers as appropriate.

## Contributing
If you want to contribute, recommended places to start (evidence-based):
- Fix the truncated store implementation at src/store/useStore.ts and add unit tests for rank/XP calculations.
- Ensure route imports point to existing files or add placeholder components for missing modules referenced in src/router.tsx.
- Add an ESLint configuration file to match the lint script and enable CI linting.
- Introduce a basic test runner and write smoke tests for Landing and Dashboard.
- Reduce or conditionally render heavy Three.js scenes (ParticleField defaults may be high) to improve performance on low-end devices.

Inspect the manifests and code to plan changes:
- package.json for scripts/deps
- vite.config.ts, tsconfig.json, tailwind.config.js for build/runtime behavior
- src/store/useStore.ts for the known truncation point
- src/router.tsx for missing route targets

## License
The repository's existing README (as supplied) declares the project license as MIT.

</details>

---

<p align="center"><sub>README motion system · visual layer by RepoSignal · implementation details remain project-specific</sub></p>
