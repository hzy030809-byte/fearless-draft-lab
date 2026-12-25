# Data sources

- **Champion list, roles, tags, meta scores** — hand-authored sample values
  written for this demo. Meta scores are illustrative, not measured.
- **Counter / synergy relations** — hand-authored sample pairs.
- **Opponent team "Sample Five"** — fully synthetic: invented player names,
  comfort pools, macro percentages. No real team or player is represented.
- Nothing was scraped; no third-party API or API key is used. GRID data is
  optional for this hackathon and is not used in this build.
- Champion names are used nominatively as data labels. No Riot Games
  artwork, logos, sounds, or other assets are included, per the Riot
  developer policy for fan projects. The product name, UI, and code are
  original.

## Switchable synthetic benchmark datasets

The dataset selector in the UI switches between two hand-authored
synthetic benchmarks, both defined in `src/data.js` (`DATASETS`):

| | A — early-aggression (default) | B — late-scaling |
|---|---|---|
| Meta | baseline sample values | scaling picks +3…+6, early picks −3…−6 (clamped 0–100) |
| Opponent | "Sample Five", first-dragon 64%, early aggression 72 | "Sample Five B", first-dragon 38%, late scaling 79, different comfort pools |
| Structure | 34 champions, same roles/tags | identical |
| Counters / synergy | sample pairs | identical |

Both are **synthetic benchmarks for exercising the engine**, clearly
labeled as such in the UI — neither represents a real patch, team, or
player. Because structure is held constant, switching datasets shows
exactly how recommendations move with meta/scouting inputs (e.g. top ban
Ahri → Jinx) without confounding code changes. The selected dataset is
persisted in `localStorage` separately from draft state.
