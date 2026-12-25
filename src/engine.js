// Fearless Draft recommendation engine (pure functions, no DOM).
// Score = meta + role fit + synergy + counter + comp balance + fearless value,
// with an explainable breakdown and a hard-constraint report per champion.
// Weights live in WEIGHTS so they can be audited / sensitivity-tested in one
// place; see docs/METHODOLOGY.md for normalization and sensitivity notes.
(function (root) {
  const ALL = (typeof module !== "undefined") ? require("./data.js") : root.DRAFT_DATA;

  // All score terms are in "meta points": meta itself spans 74-85 in the
  // sample data, so a +6 synergy is worth roughly half the full meta range.
  const WEIGHTS = {
    primaryRole: 8, flexRole: 3, offRole: -25,
    synergyPair: 6, engageLayering: 2,
    counter: 7, // applied +/- per known matchup
    singleDamage: -8, mixedDamage: 3,
    noEngage: -6, noPeel: -4, noFrontline: -4, engageTeamfight: 3,
    lateFlex: 3, denyComfort: 5, denyComfortThreshold: 85,
    banComfortShare: 0.6, banMetaShare: 0.4,
  };

  let datasetKey = "baseline";
  let DATA, byName, synSet;
  function setDataset(key) {
    if (!ALL.DATASETS[key]) throw new Error(`unknown dataset: ${key}`);
    datasetKey = key;
    DATA = ALL.DATASETS[key];
    byName = Object.fromEntries(DATA.champions.map(c => [c.name, c]));
    synSet = new Set(DATA.synergy.map(([a, b]) => [a, b].sort().join("|")));
    return datasetKey;
  }
  setDataset("baseline");

  function synergyScore(name, allies) {
    let s = 0; const why = [];
    for (const a of allies) {
      if (synSet.has([name, a].sort().join("|"))) { s += WEIGHTS.synergyPair; why.push(`synergy with ${a} +${WEIGHTS.synergyPair}`); }
      const shared = byName[name].tags.filter(t => byName[a].tags.includes(t));
      if (shared.includes("engage") && byName[name].tags.includes("teamfight")) { s += WEIGHTS.engageLayering; why.push(`engage+teamfight layering with ${a} +${WEIGHTS.engageLayering}`); }
    }
    return { s, why };
  }

  function counterScore(name, enemies) {
    let s = 0; const why = [];
    for (const e of enemies) {
      if ((DATA.counters[name] || []).includes(e)) { s += WEIGHTS.counter; why.push(`counters ${e} +${WEIGHTS.counter}`); }
      if ((DATA.counters[e] || []).includes(name)) { s -= WEIGHTS.counter; why.push(`countered by ${e} ${-WEIGHTS.counter}`); }
    }
    return { s, why };
  }

  // Composition balance: damage split, engage, peel, frontline.
  function compScore(name, allies) {
    const team = [...allies, name].map(n => byName[n]);
    let s = 0; const why = [];
    const ap = team.filter(c => c.dmg === "AP").length;
    const ad = team.length - ap;
    if (team.length >= 3 && Math.min(ap, ad) === 0) { s += WEIGHTS.singleDamage; why.push(`single damage type ${WEIGHTS.singleDamage}`); }
    else if (team.length >= 3) { s += WEIGHTS.mixedDamage; why.push(`mixed damage +${WEIGHTS.mixedDamage}`); }
    const has = tag => team.some(c => c.tags.includes(tag));
    if (team.length >= 4 && !has("engage")) { s += WEIGHTS.noEngage; why.push(`no engage tool ${WEIGHTS.noEngage}`); }
    if (team.length >= 4 && !has("peel")) { s += WEIGHTS.noPeel; why.push(`no peel ${WEIGHTS.noPeel}`); }
    if (team.length >= 4 && !has("tank")) { s += WEIGHTS.noFrontline; why.push(`no frontline ${WEIGHTS.noFrontline}`); }
    if (has("engage") && has("teamfight")) { s += WEIGHTS.engageTeamfight; why.push(`engage + teamfight combo +${WEIGHTS.engageTeamfight}`); }
    return { s, why };
  }

  // Fearless value: in later games, saving a flex pick / burning opponent comfort.
  function fearlessScore(name, ctx) {
    let s = 0; const why = [];
    const champ = byName[name];
    if (ctx.gameNumber >= 3 && champ.roles.length > 1) { s += WEIGHTS.lateFlex; why.push(`flex pick value in late series +${WEIGHTS.lateFlex}`); }
    // Deny value: opponent comfort pick we can take away by picking/banning.
    for (const p of DATA.opponent.players) {
      const comfort = p.pool[name];
      if (comfort && comfort >= WEIGHTS.denyComfortThreshold) { s += WEIGHTS.denyComfort; why.push(`denies ${p.ign} comfort pick (${comfort}) +${WEIGHTS.denyComfort}`); }
    }
    return { s, why };
  }

  // Hard constraints are pass/fail facts, not score terms: a recommendation
  // must show zero conflicts, and the coach sees what the pick still leaves
  // uncovered (roles, comp tools) and how deep the remaining pool is.
  function hardConstraints(name, ctx) {
    const allies = ctx.allies || [], enemies = ctx.enemies || [];
    const banned = ctx.banned || [], locked = ctx.fearlessLocked || [];
    const conflicts = [];
    if (locked.includes(name)) conflicts.push("fearless-locked");
    if (banned.includes(name)) conflicts.push("banned");
    if (allies.includes(name) || enemies.includes(name)) conflicts.push("already picked");
    const team = [...allies, name].map(n => byName[n]).filter(Boolean);
    const coveredRoles = new Set(team.flatMap(c => c.roles));
    const uncoveredRoles = ALL.ROLES.filter(r => !coveredRoles.has(r));
    const has = tag => team.some(c => c.tags.includes(tag));
    const compGaps = ["engage", "peel", "tank"].filter(t => !has(t));
    const unavailable = new Set([...allies, ...enemies, ...banned, ...locked, name]);
    const poolDepth = {};
    for (const r of uncoveredRoles) {
      poolDepth[r] = DATA.champions.filter(c =>
        !unavailable.has(c.name) && c.roles[0] === r).length;
    }
    const slotsLeft = Math.max(0, 5 - team.length);
    const summary =
      `locked-pool conflicts ${conflicts.length}` +
      (conflicts.length ? ` (${conflicts.join(", ")})` : "") +
      ` · role coverage gap: ${uncoveredRoles.length ? uncoveredRoles.join("/") : "none"}` +
      ` · comp gaps: ${compGaps.length ? compGaps.join("/") : "none"}` +
      ` · picks left after this: ${slotsLeft}` +
      (uncoveredRoles.length
        ? ` · remaining pool ${uncoveredRoles.map(r => `${r}:${poolDepth[r]}`).join(" ")}`
        : "");
    return { conflicts, uncoveredRoles, compGaps, slotsLeft, poolDepth, summary };
  }

  function scoreChampion(name, ctx) {
    const champ = byName[name];
    const parts = [];
    let total = champ.meta;
    parts.push(`meta ${champ.meta}`);
    if (ctx.role) {
      if (champ.roles[0] === ctx.role) { total += WEIGHTS.primaryRole; parts.push(`primary role +${WEIGHTS.primaryRole}`); }
      else if (champ.roles.includes(ctx.role)) { total += WEIGHTS.flexRole; parts.push(`flex role +${WEIGHTS.flexRole}`); }
      else { total += WEIGHTS.offRole; parts.push(`off-role ${WEIGHTS.offRole}`); }
    }
    for (const fn of [
      () => synergyScore(name, ctx.allies || []),
      () => counterScore(name, ctx.enemies || []),
      () => compScore(name, ctx.allies || []),
      () => fearlessScore(name, ctx),
    ]) {
      const r = fn(); total += r.s; parts.push(...r.why);
    }
    const constraints = hardConstraints(name, ctx);
    return { name, total: Math.round(total * 10) / 10, breakdown: parts, constraints };
  }

  // ctx: { allies, enemies, banned, fearlessLocked, role, gameNumber }
  function recommend(ctx, limit = 8) {
    const unavailable = new Set([
      ...(ctx.allies || []), ...(ctx.enemies || []),
      ...(ctx.banned || []), ...(ctx.fearlessLocked || []),
    ]);
    return DATA.champions
      .filter(c => !unavailable.has(c.name))
      .map(c => scoreChampion(c.name, ctx))
      .sort((a, b) => b.total - a.total)
      .slice(0, limit);
  }

  // Ban suggestions: opponent comfort x meta, respecting fearless locks.
  function recommendBans(ctx, limit = 5) {
    const unavailable = new Set([
      ...(ctx.allies || []), ...(ctx.enemies || []),
      ...(ctx.banned || []), ...(ctx.fearlessLocked || []),
    ]);
    const scored = [];
    for (const p of DATA.opponent.players) {
      for (const [name, comfort] of Object.entries(p.pool)) {
        if (unavailable.has(name) || !byName[name]) continue;
        const value = comfort * WEIGHTS.banComfortShare + byName[name].meta * WEIGHTS.banMetaShare;
        scored.push({ name, value: Math.round(value * 10) / 10,
          why: `${p.ign} comfort ${comfort}, meta ${byName[name].meta}`,
          constraints: hardConstraints(name, ctx) });
      }
    }
    return scored.sort((a, b) => b.value - a.value).slice(0, limit);
  }

  // Standard draft order (simplified): B B B B B B P P P P P P B B B B P P P P
  const DRAFT_ORDER = [
    ...Array(6).fill("ban"), "blue", "red", "red", "blue", "blue", "red",
    ...Array(4).fill("ban"), "red", "blue", "blue", "red",
  ];

  const api = {
    scoreChampion, recommend, recommendBans, hardConstraints, DRAFT_ORDER,
    WEIGHTS, setDataset,
    get byName() { return byName; },
    get datasetKey() { return datasetKey; },
    get dataset() { return DATA; },
  };
  if (typeof module !== "undefined") module.exports = api;
  root.DRAFT_ENGINE = api;
})(typeof window !== "undefined" ? window : globalThis);
