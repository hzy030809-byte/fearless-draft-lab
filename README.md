# Fearless Draft Lab

Macro scouting & ban/pick manager for best-of series played under **Fearless
Draft** rules, built for the Cloud9 x JetBrains "Sky's The Limit" Hackathon
2026, **Category 2 — League of Legends macro scouting & BP management**.

## What it does

- **Fearless series state** — finishing a game locks every picked champion
  (both teams) for the rest of the series, exactly like Fearless Draft.
  Locked champions disappear from the board and from all recommendations.
- **Draft board** — simplified standard order (6 bans → 6 picks → 4 bans →
  4 picks), click-to-draft, champion search, state persisted in
  `localStorage`, one-click JSON export.
- **Explainable pick recommendations** — every suggestion shows its full
  score breakdown: patch meta, role fit, synergy pairs, counter matchups,
  composition balance (damage split / engage / peel / frontline), flex-pick
  value in late series games, and denial value against opponent comfort picks.
- **Hard-constraint line on every recommendation** — locked-pool
  conflicts (always 0), remaining role-coverage gap, comp gaps
  (engage/peel/frontline), picks left, and remaining pool depth per
  uncovered role, shown separately from the soft score.
- **Two switchable synthetic benchmark datasets** — A early-aggression
  meta / B late-scaling meta (same structure, different meta + scouting),
  labeled synthetic in the UI; switching shows how recommendations move
  with the data. See `docs/DATA.md`.
- **Ban recommendations** — ranked by opponent player comfort × meta, so
  bans target what the scouted players actually play.
- **Opponent scouting panel** — macro tendencies (first dragon/herald/tower,
  early aggression vs late scaling) and per-player champion pools with
  comfort bars and tendency notes.

## Run it

No build step, no dependencies.

```bash
python3 src/server.py        # then open http://localhost:8765
node src/engine.test.js      # engine unit tests
```

Or open `src/index.html` directly in a browser.

## Project layout

```
src/      index.html, styles.css, app.js (UI), engine.js (pure scoring), data.js (sample data)
docs/     METHODOLOGY.md, DATA.md, JETBRAINS.md
video/    SCRIPT.md (3-minute demo script)
assets/   (reserved for original artwork)
.idea/    JetBrains IDE project configuration + run configuration
.junie/   Junie guidelines
```

## Data & IP note

All statistics are a **synthetic, hand-authored sample dataset** (see
`docs/DATA.md`) — nothing is scraped and no API key is needed. Champion names
appear nominatively as data labels only; no Riot Games artwork, logos, or
assets are included. This is an unofficial fan-made coaching tool, not
affiliated with Riot Games or Cloud9.

## License

MIT — see `LICENSE`.
