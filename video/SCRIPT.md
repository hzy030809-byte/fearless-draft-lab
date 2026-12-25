# 3-minute demo video script

**0:00–0:35 Pain point + Fearless rules.** "In a Fearless Draft series,
every champion either team picks is locked for the rest of the series.
Game 3, your spreadsheet says your mid's best pick is available — it
isn't, you played it in game 1. Coaches track locks, comfort pools and
comp needs by hand, in 30-second pick windows. This is Fearless Draft
Lab." Show the board, point at the fearless-locked list, state the rule
once: picked = gone for the series, both teams.

**0:35–1:45 Recommendation breakdown + bans/scouting.** Scouting panel
first: Sample Five takes first dragon 64%, mid comfort Ahri 93 — ban
recommendations already rank Ahri first (0.6×comfort + 0.4×meta, not
guesswork). Then draft: read one pick recommendation's breakdown aloud —
meta, role fit, synergy with Rakan, counters their mid, denies a comfort
pick — and its hard-constraint line: "locked-pool conflicts 0, role gap
TOP/ADC, two picks left, pool depth TOP:7 ADC:5." Emphasize: soft score
and hard constraints are shown separately, every point auditable in
30 seconds. Flip the dataset selector to synthetic benchmark B for two
seconds: top ban flips Ahri → Jinx — same engine, different meta.

**1:45–2:30 Side-swap review (换边复盘).** Finish game 1 → all ten picks
lock. Switch our side to red for game 2 and review the same board from
the other side: locked champions are gone from board and
recommendations, flex picks rise in value, ban list re-ranks against the
remaining comfort pool. Show JSON export of the series state — this is
the between-games review artifact a coach actually carries into game 2.

**2:30–3:00 JetBrains workflow + close.** Open the project in the
JetBrains IDE: `.idea/` run configuration "Demo Server" launches the
demo, `.junie/guidelines.md` pins the pure-engine / no-Riot-assets /
test rules for Junie-assisted edits, run `node src/engine.test.js` green
in the IDE terminal. Close: open-source MIT, synthetic benchmark data
clearly labeled, engine ready to plug into real feeds (GRID optional).
