# Junie Guidelines — Fearless Draft Lab

Project: macro scouting & Fearless Draft ban/pick manager (Cloud9 x JetBrains hackathon, Category 2).

## Stack
- Vanilla JavaScript (ES6), no build step, no external dependencies.
- `src/data.js` — sample dataset (synthetic, hand-authored; see docs/DATA.md).
- `src/engine.js` — pure recommendation engine, must stay DOM-free and Node-testable.
- `src/app.js` — UI state machine and rendering only.
- `src/server.py` — zero-dependency static server for the demo.

## Rules for changes
- Keep engine functions pure; add a case to `src/engine.test.js` for every scoring change.
- Never add Riot artwork, logos, or scraped statistics. Champion names are data labels only.
- Every recommendation must keep its explainable breakdown strings.
- Run `node src/engine.test.js` before committing.
