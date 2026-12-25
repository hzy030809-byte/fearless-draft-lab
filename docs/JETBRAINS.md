# JetBrains tooling in this project

Honest record of what is in the repository. This file deliberately does
**not** claim IDE/Junie sessions that have not happened yet; the checklist
at the bottom is what must be done and recorded before submission.

## What is committed

- `.idea/` — JetBrains IDE project configuration: web module definition
  (`cloud9-jetbrains.iml`, `src/` as source root), JavaScript language
  level (ES6), and a saved **run configuration** ("Demo Server") that
  launches `src/server.py` from the IDE.
- `.junie/guidelines.md` — Junie guidelines pinning the stack, the
  pure-engine rule, the no-Riot-assets rule, and the test command, so
  Junie-assisted edits stay consistent with the architecture.

## How each module is built / maintained in the IDE workflow

| Module | Role | JetBrains workflow |
|---|---|---|
| `src/engine.js` | Pure scoring + hard-constraint engine, DOM-free | Edited under `.junie/guidelines.md` rules (pure functions, weights only in `WEIGHTS`); every change gated by the test run below |
| `src/engine.test.js` | Node unit tests (locks, synergy/counter direction, constraints, dataset switching) | Run from the IDE terminal / run configuration before committing engine changes |
| `src/data.js` | Synthetic benchmark datasets A/B | Data-only edits; structure changes must keep both datasets shape-identical |
| `src/app.js` + `src/index.html` + `src/styles.css` | UI: draft state machine, rendering, dataset switch | Web module in `.idea/` (ES6 language level); preview via the "Demo Server" run configuration |
| `src/server.py` | Zero-dependency static server | Launched by the saved "Demo Server" run configuration |
| `docs/`, `video/` | Methodology, data provenance, this file, video script | Kept in-repo so the submission story is versioned with the code |

Intended workflow: open the folder in WebStorm / IntelliJ IDEA, run the
"Demo Server" configuration, use Junie with the committed guidelines for
engine changes, and keep `node src/engine.test.js` green.

## Pre-submission checklist — real usage record still to capture

The hackathon requires building with at least one JetBrains tool, so
before submitting, actually do the following and replace this section
with the concrete record (do not submit the intended workflow as if it
were the record):

- [ ] Open the project in a JetBrains IDE (record product + version,
      e.g. WebStorm / IntelliJ IDEA / Rider) using the committed
      `.idea/` configuration; screenshot the project view.
- [ ] Run the "Demo Server" run configuration from the IDE; screenshot
      the running demo launched from the IDE.
- [ ] Use Junie (with `.junie/guidelines.md`) for at least 2–3 real,
      reproducible tasks — suggested: a hard-constraint edge-case test,
      a recommendation-export feature, a JSON schema check for exported
      draft state. Keep the resulting commits; note which modules Junie
      generated vs. what was hand-corrected.
- [ ] Run `node src/engine.test.js` in the IDE terminal; screenshot the
      green run for the video (2:30–3:00 segment).
- [ ] Record the JetBrains trial/license used (the hackathon provides
      trial codes after registration) — product, version, dates.
- [ ] Update this file with the above facts and dates, and make sure the
      Devpost description's JetBrains section matches it exactly.
