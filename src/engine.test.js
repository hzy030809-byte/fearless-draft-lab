// Run: node src/engine.test.js
const assert = require("assert");
const ENG = require("./engine.js");

// Fearless lock: locked champions never recommended.
let recs = ENG.recommend({ allies: [], enemies: [], banned: [],
  fearlessLocked: ["Ahri", "Ashe"], role: "MID", gameNumber: 3 });
assert(!recs.some(r => ["Ahri", "Ashe"].includes(r.name)), "locked champ leaked");

// Role fit: top MID recommendation is a real mid laner.
assert(ENG.byName[recs[0].name].roles.includes("MID"), "off-role topped list");

// Synergy: Orianna scores higher with Rakan ally than without.
const alone = ENG.scoreChampion("Orianna", { allies: [], enemies: [], gameNumber: 1 });
const paired = ENG.scoreChampion("Orianna", { allies: ["Rakan"], enemies: [], gameNumber: 1 });
assert(paired.total > alone.total, "synergy not applied");

// Counter: Sylas beats Azir.
const vsAzir = ENG.scoreChampion("Sylas", { allies: [], enemies: ["Azir"], gameNumber: 1 });
const vsNone = ENG.scoreChampion("Sylas", { allies: [], enemies: [], gameNumber: 1 });
assert(vsAzir.total > vsNone.total, "counter not applied");

// Ban recs target opponent comfort (Lee Sin 95 is the top comfort).
const bans = ENG.recommendBans({ allies: [], enemies: [], banned: [], fearlessLocked: [] });
assert.strictEqual(bans[0].name, "Ahri"); // 93*0.6+85*0.4=89.8, edges out Lee Sin 89.4

// Draft order shape: 10 bans + 10 picks.
assert.strictEqual(ENG.DRAFT_ORDER.filter(x => x === "ban").length, 10);
assert.strictEqual(ENG.DRAFT_ORDER.length, 20);

// Hard constraints: recommendations always report zero conflicts, and a
// locked champion scored directly reports the conflict explicitly.
assert(recs.every(r => r.constraints.conflicts.length === 0), "rec with conflict");
assert(recs[0].constraints.summary.includes("locked-pool conflicts 0"), "constraint summary missing");
const lockedScore = ENG.scoreChampion("Ahri", { allies: [], enemies: [], banned: [],
  fearlessLocked: ["Ahri"], gameNumber: 2 });
assert(lockedScore.constraints.conflicts.includes("fearless-locked"), "lock conflict not reported");
const gapScore = ENG.scoreChampion("Orianna", { allies: ["Rakan", "Sejuani"],
  enemies: [], banned: [], fearlessLocked: [], gameNumber: 1 });
assert.deepStrictEqual(gapScore.constraints.uncoveredRoles, ["TOP", "ADC"]);
assert.strictEqual(gapScore.constraints.slotsLeft, 2);
assert(gapScore.constraints.poolDepth.TOP > 0 && gapScore.constraints.poolDepth.ADC > 0);

// Switchable synthetic datasets: B shifts meta/opponent, A restores exactly.
const baseTop = ENG.recommend({ allies: [], enemies: [], banned: [], fearlessLocked: [], gameNumber: 1 }, 3)
  .map(r => r.name).join(",");
ENG.setDataset("lateScaling");
assert.strictEqual(ENG.datasetKey, "lateScaling");
assert.strictEqual(ENG.byName["Jinx"].meta, 87); // 81 + 6 late-scaling shift
assert.strictEqual(ENG.recommendBans({ allies: [], enemies: [], banned: [], fearlessLocked: [] })[0].name, "Jinx");
ENG.setDataset("baseline");
assert.strictEqual(ENG.byName["Jinx"].meta, 81);
assert.strictEqual(ENG.recommend({ allies: [], enemies: [], banned: [], fearlessLocked: [], gameNumber: 1 }, 3)
  .map(r => r.name).join(","), baseTop);
assert.throws(() => ENG.setDataset("nope"), /unknown dataset/);

console.log("engine.test.js: all assertions passed");
console.log("sample MID recs game3:", recs.slice(0, 3).map(r => `${r.name}=${r.total}`).join(", "));
