// Sample dataset built by hand for demonstration.
// Champion names are used nominatively as data labels only; no Riot artwork,
// logos, or assets are included. All statistics are synthetic sample values,
// not scraped from any service. See docs/DATA.md.
(function (root) {
  const CHAMPIONS = [
    // name, roles, tags, meta (0-100 patch strength), damage profile
    ["Aatrox", ["TOP"], ["fighter", "sustain", "teamfight"], 82, "AD"],
    ["Renekton", ["TOP"], ["fighter", "early", "dive"], 78, "AD"],
    ["Jax", ["TOP", "JGL"], ["fighter", "splitpush", "scaling"], 80, "AD"],
    ["Camille", ["TOP"], ["fighter", "pick", "splitpush"], 79, "AD"],
    ["K'Sante", ["TOP"], ["tank", "peel", "teamfight"], 76, "AD"],
    ["Rumble", ["TOP"], ["mage", "early", "teamfight"], 84, "AP"],
    ["Gnar", ["TOP"], ["fighter", "teamfight", "poke"], 74, "AD"],
    ["Lee Sin", ["JGL"], ["fighter", "early", "pick"], 81, "AD"],
    ["Sejuani", ["JGL"], ["tank", "engage", "peel"], 77, "AP"],
    ["Vi", ["JGL"], ["fighter", "dive", "pick"], 83, "AD"],
    ["Xin Zhao", ["JGL"], ["fighter", "early", "dive"], 80, "AD"],
    ["Kindred", ["JGL"], ["marksman", "scaling", "carry"], 75, "AD"],
    ["Lillia", ["JGL"], ["mage", "scaling", "teamfight"], 78, "AP"],
    ["Ahri", ["MID"], ["mage", "pick", "roam"], 85, "AP"],
    ["Orianna", ["MID"], ["mage", "teamfight", "scaling"], 82, "AP"],
    ["Azir", ["MID"], ["mage", "scaling", "poke"], 79, "AP"],
    ["Sylas", ["MID"], ["fighter", "dive", "sustain"], 81, "AP"],
    ["Taliyah", ["MID", "JGL"], ["mage", "roam", "pick"], 80, "AP"],
    ["Akali", ["MID", "TOP"], ["assassin", "dive", "carry"], 77, "AP"],
    ["Corki", ["MID", "ADC"], ["marksman", "poke", "scaling"], 78, "AD"],
    ["Ashe", ["ADC"], ["marksman", "pick", "utility"], 84, "AD"],
    ["Varus", ["ADC"], ["marksman", "poke", "pick"], 82, "AD"],
    ["Kai'Sa", ["ADC"], ["marksman", "dive", "scaling"], 83, "AD"],
    ["Jinx", ["ADC"], ["marksman", "scaling", "carry"], 81, "AD"],
    ["Ezreal", ["ADC"], ["marksman", "poke", "safe"], 79, "AD"],
    ["Kalista", ["ADC"], ["marksman", "early", "utility"], 76, "AD"],
    ["Xayah", ["ADC"], ["marksman", "safe", "teamfight"], 80, "AD"],
    ["Nautilus", ["SUP"], ["tank", "engage", "pick"], 83, "AP"],
    ["Rakan", ["SUP"], ["support", "engage", "peel"], 82, "AP"],
    ["Lulu", ["SUP"], ["support", "peel", "utility"], 79, "AP"],
    ["Renata Glasc", ["SUP"], ["support", "peel", "teamfight"], 78, "AP"],
    ["Rell", ["SUP", "JGL"], ["tank", "engage", "teamfight"], 80, "AP"],
    ["Karma", ["SUP", "MID"], ["mage", "poke", "utility"], 77, "AP"],
    ["Braum", ["SUP"], ["tank", "peel", "utility"], 76, "AP"],
  ].map(([name, roles, tags, meta, dmg]) => ({ name, roles, tags, meta, dmg }));

  // Sparse counter relations: key beats value list (sample, hand-authored).
  const COUNTERS = {
    "Renekton": ["Aatrox", "Jax"], "Jax": ["Camille"], "Rumble": ["K'Sante", "Gnar"],
    "Sejuani": ["Lee Sin"], "Vi": ["Kindred"], "Ahri": ["Sylas"],
    "Azir": ["Taliyah"], "Sylas": ["Azir", "Orianna"], "Akali": ["Orianna"],
    "Ashe": ["Kalista"], "Varus": ["Ashe"], "Kai'Sa": ["Ezreal"],
    "Xayah": ["Kai'Sa"], "Nautilus": ["Lulu"], "Rakan": ["Karma"],
    "Renata Glasc": ["Nautilus", "Rell"], "Braum": ["Ashe", "Varus"],
    "Lulu": ["Vi", "Akali"], "Camille": ["Gnar"], "Lee Sin": ["Lillia"],
  };

  // Synergy pairs (sample, hand-authored).
  const SYNERGY = [
    ["Orianna", "Rakan"], ["Orianna", "Vi"], ["Ahri", "Vi"], ["Ahri", "Xin Zhao"],
    ["Ashe", "Braum"], ["Varus", "Nautilus"], ["Kai'Sa", "Nautilus"],
    ["Jinx", "Lulu"], ["Kalista", "Renata Glasc"], ["Xayah", "Rakan"],
    ["Sejuani", "Renekton"], ["Sejuani", "Aatrox"], ["Taliyah", "Vi"],
    ["Rumble", "Sejuani"], ["Azir", "Sejuani"], ["Ezreal", "Karma"],
  ];

  // Opponent scouting profiles (fully synthetic sample team "Sample Five").
  const OPPONENT = {
    team: "Sample Five (synthetic demo data)",
    macro: {
      firstDragonPct: 64, firstHeraldPct: 41, firstTowerPct: 55,
      avgGameMinutes: 31.4, earlyAggression: 72, lateScaling: 48,
      dragonSoulRatePct: 38, baronSetupScore: 57,
    },
    players: [
      { role: "TOP", ign: "DemoTop", pool: { "Aatrox": 92, "Renekton": 88, "Jax": 74, "Rumble": 61 }, tendency: "Weak-side absorber, TP flank threat" },
      { role: "JGL", ign: "DemoJgl", pool: { "Lee Sin": 95, "Vi": 86, "Sejuani": 70, "Xin Zhao": 79 }, tendency: "Early invade, plays for first dragon" },
      { role: "MID", ign: "DemoMid", pool: { "Ahri": 93, "Orianna": 85, "Azir": 72, "Sylas": 80 }, tendency: "Roam-heavy, river priority" },
      { role: "ADC", ign: "DemoAdc", pool: { "Ashe": 90, "Varus": 87, "Kai'Sa": 78, "Jinx": 69 }, tendency: "Utility ADC, lane bully" },
      { role: "SUP", ign: "DemoSup", pool: { "Nautilus": 91, "Rakan": 84, "Renata Glasc": 73, "Lulu": 66 }, tendency: "Roams at level 3, deep wards" },
    ],
  };

  const ROLES = ["TOP", "JGL", "MID", "ADC", "SUP"];

  // Switchable synthetic benchmark datasets. Both are hand-authored sample
  // data (see docs/DATA.md); switching only changes meta values and the
  // scouted opponent profile, never the champion/role/tag structure, so
  // recommendation changes between datasets isolate the data effect.
  const META_SHIFT_LATE = { // late-scaling patch: scaling picks up, early picks down
    "Jinx": 6, "Azir": 5, "Orianna": 4, "Kai'Sa": 4, "Lillia": 5, "Kindred": 4,
    "Jax": 4, "Corki": 3, "Ezreal": 3, "Renekton": -6, "Lee Sin": -5,
    "Kalista": -5, "Rumble": -4, "Xin Zhao": -4, "Nautilus": -3,
  };
  const OPPONENT_LATE = {
    team: "Sample Five B (synthetic benchmark B: late-scaling variant)",
    macro: {
      firstDragonPct: 38, firstHeraldPct: 52, firstTowerPct: 44,
      avgGameMinutes: 36.8, earlyAggression: 41, lateScaling: 79,
      dragonSoulRatePct: 47, baronSetupScore: 74,
    },
    players: [
      { role: "TOP", ign: "DemoTopB", pool: { "Jax": 90, "K'Sante": 84, "Gnar": 76, "Aatrox": 68 }, tendency: "Split-push, plays for side-lane pressure" },
      { role: "JGL", ign: "DemoJglB", pool: { "Lillia": 91, "Sejuani": 85, "Kindred": 77, "Vi": 70 }, tendency: "Farm-first, scales into teamfights" },
      { role: "MID", ign: "DemoMidB", pool: { "Azir": 94, "Orianna": 88, "Corki": 79, "Ahri": 65 }, tendency: "Wave-clear anchor, late DPS" },
      { role: "ADC", ign: "DemoAdcB", pool: { "Jinx": 93, "Kai'Sa": 86, "Ezreal": 80, "Ashe": 62 }, tendency: "Hyper-carry, protected scaling" },
      { role: "SUP", ign: "DemoSupB", pool: { "Lulu": 90, "Renata Glasc": 85, "Braum": 78, "Rakan": 69 }, tendency: "Peel-first, disengage" },
    ],
  };
  const DATASETS = {
    baseline: {
      label: "Synthetic benchmark A — early-aggression meta (default)",
      champions: CHAMPIONS, counters: COUNTERS, synergy: SYNERGY, opponent: OPPONENT,
    },
    lateScaling: {
      label: "Synthetic benchmark B — late-scaling meta",
      champions: CHAMPIONS.map(c => ({ ...c, meta: Math.max(0, Math.min(100, c.meta + (META_SHIFT_LATE[c.name] || 0))) })),
      counters: COUNTERS, synergy: SYNERGY, opponent: OPPONENT_LATE,
    },
  };
  const api = { CHAMPIONS, COUNTERS, SYNERGY, OPPONENT, ROLES, DATASETS };
  if (typeof module !== "undefined") module.exports = api;
  root.DRAFT_DATA = api;
})(typeof window !== "undefined" ? window : globalThis);
