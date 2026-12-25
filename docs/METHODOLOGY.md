# Methodology

## Problem

Fearless Draft changes ban/pick from a single-game puzzle into a series-long
resource game: every champion picked by either team is locked for the rest
of the series. Coaches must track locks, opponent comfort pools, and
composition needs simultaneously — usually in a spreadsheet.

## Approach

A transparent, additive scoring model instead of a black box, because a
coach needs to argue with the tool in 30 seconds between picks:

```
score = meta
      + role fit        (+8 primary / +3 flex / −25 off-role)
      + synergy         (+6 known pair, +2 engage+teamfight layering)
      + counter         (±7 per known matchup)
      + comp balance    (damage split, engage, peel, frontline checks)
      + fearless value  (flex picks worth more in games 3–5;
                         +5 for denying an opponent comfort pick ≥85)
```

Ban value = `0.6 × opponent comfort + 0.4 × meta`, computed from the
scouted per-player pools and respecting fearless locks.

Every recommendation renders its breakdown, so each point is auditable.
The engine (`src/engine.js`) is pure and DOM-free, unit-tested in Node
(`src/engine.test.js`): fearless locks never leak into recommendations,
synergy/counter terms move scores in the right direction, ban ranking
targets top comfort.

## Hard constraints (separate from score)

Score terms are preferences; constraints are pass/fail facts. Every pick
and ban recommendation therefore also renders a constraint line:

```
⚖ locked-pool conflicts 0 · role coverage gap: TOP/ADC · comp gaps: none
  · picks left after this: 2 · remaining pool TOP:7 ADC:5
```

- **Locked-pool conflicts** — count of hard-rule violations for this
  champion (fearless-locked, banned, already picked). Recommendations are
  filtered so this is always 0; scoring a locked champion directly reports
  the conflict explicitly instead of silently ranking it.
- **Role coverage gap** — roles no current ally (plus this pick) can play,
  so the coach sees what the remaining picks *must* cover.
- **Comp gaps** — missing engage / peel / frontline tools after this pick.
- **Picks left + remaining pool depth** — how many slots remain and how
  many available primary-role champions are left per uncovered role, which
  is the Fearless-specific scarcity signal late in a series.

## Weight normalization

All terms are denominated in **meta points**. Meta in the sample data spans
74–85 (an 11-point range), which anchors the scale: a synergy pair (+6) is
worth about half the entire meta spread, a counter matchup (±7) slightly
more, and off-role (−25) is deliberately larger than any positive term
stack so an off-role pick cannot win on synergy alone. Ban value is a
convex combination (0.6 comfort + 0.4 meta, shares sum to 1), keeping it
on the same 0–100 scale as its inputs. All weights live in one `WEIGHTS`
object in `src/engine.js` so they can be audited and varied in one place.

## Sensitivity check

Weights are hand-tuned heuristics, so we checked how much they matter.
Reference scenario: game 3, allies Rakan+Sejuani, enemies Azir+Ashe,
Ahri banned, Vi+Varus fearless-locked, drafting MID. Baseline top-8:
Orianna, Corki, Sylas, Akali, Taliyah, Karma, Aatrox, Renekton.
Each weight was varied ×0.5 and ×1.5 one at a time:

- **Top-1 never changes** under any single-weight ±50% variation —
  Orianna's lead comes from several terms stacking (meta + primary role +
  synergy + counter), not one fragile weight.
- Top-8 membership is stable (8/8 overlap) for 13 of 16 weights. The
  exceptions are all at the list tail: off-role ×0.5 (6/8 — off-role
  champions creep in, which is why −25 stays large), deny-comfort ×0.5
  (7/8), engage+teamfight ×1.5 (7/8).
- Reading: the ranking head is robust to weight choice; the tail is where
  coaching judgment should override the tool, which is exactly what the
  per-point breakdown and constraint line are for.

## Switchable synthetic benchmark datasets

The UI ships two hand-authored synthetic datasets (see `docs/DATA.md`):
**A** early-aggression meta (default) and **B** late-scaling meta (meta
shifts for scaling/early picks, a different scouted opponent profile).
Champion structure, counters and synergy are identical, so switching
isolates the data effect: e.g. top ban flips from Ahri (A) to Jinx (B),
and Jinx's meta moves 81 → 87. This is a benchmark harness for the
engine, not a claim about any real patch.

## Limitations & next steps

- Sample datasets are synthetic and small (34 champions); the data layer
  is isolated in `src/data.js` so a real feed (e.g. GRID, which the
  hackathon lists as optional) can replace it without touching the engine.
- Weights are hand-tuned heuristics, not learned; with match history they
  could be fit by logistic regression on draft outcomes. The sensitivity
  check above bounds how wrong the current weights can be at the head of
  the list.
- Draft order is the simplified standard sequence; side selection per game
  and pick-order role assignment are manual.
