# Devpost submission draft — Fearless Draft Lab (NOT submitted)

Category: 2 — League of Legends macro scouting & BP management

## Inspiration
Fearless Draft locks every picked champion for the rest of a series. Coaches
track locks, comfort pools and composition needs by hand inside 30-second
pick windows; one stale spreadsheet line can recommend a champion that is
already locked.

## What it does
- Fearless series state: finishing a game locks both teams' picks for the
  rest of the series; locked champions vanish from board and recommendations.
- Click-to-draft board (6 bans, 6 picks, 4 bans, 4 picks), champion search,
  localStorage persistence, one-click JSON export for between-games review.
- Explainable recommendations: full score breakdown (meta, role fit,
  synergy, counters, composition balance, flex value, denial value) plus a
  separate hard-constraint line (locked-pool conflicts, role gap, comp gaps,
  picks left, remaining pool depth) — soft score and hard constraints never
  blended.
- Ban recommendations ranked by opponent comfort x meta; opponent scouting
  panel with macro tendencies and per-player comfort pools.
- Two switchable, clearly labeled synthetic benchmark datasets (early-
  aggression meta vs late-scaling meta) so judges can see recommendations
  move with the data.

## How we built it
Zero-dependency vanilla JS: pure DOM-free scoring engine (src/engine.js),
UI state machine (src/app.js), synthetic data (src/data.js), static server
(src/server.py). JetBrains workflow: committed .idea/ project + "Demo
Server" run configuration and .junie/guidelines.md.
[TODO before submit: replace with the real JetBrains usage record from
docs/JETBRAINS.md checklist — product/version, Junie tasks, screenshots.
Do not submit the intended workflow as if it were the record.]

## Challenges
Keeping recommendations auditable in a 30-second window: every point of
score is itemized, and hard constraints are reported separately instead of
being folded into one opaque number.

## Accomplishments
Engine unit tests green (locks, synergy/counter direction, constraints,
dataset switching): `node src/engine.test.js`.

## Data & IP
All statistics are a synthetic, hand-authored sample dataset (docs/DATA.md).
Champion names are nominative data labels only; no Riot artwork/logos.
Unofficial fan-made coaching tool, not affiliated with Riot Games or Cloud9.

## What's next
Plug the engine into a real scouting feed (GRID optional); the scoring and
constraint layers are feed-agnostic.

## Still missing before submit
- [x] Public repository URL: https://github.com/hzy030809-byte/fearless-draft-lab (created and pushed 2026-12-25, 21 files on main)
- [ ] Live demo URL — GitHub Pages: https://hzy030809-byte.github.io/fearless-draft-lab/ (root index.html redirects to src/; repo pushed 2026-12-25, Pages still needs enabling in Settings > Pages: main/root, then verify 200)
- [x] 3-minute video recorded locally: video/fearless-draft-lab-demo.mp4 (157.9s, 1600x900, English TTS narration + burned subtitles; NOT uploaded to YouTube yet — upload after user review, then paste URL here)
- [ ] Real JetBrains usage record (docs/JETBRAINS.md checklist)
