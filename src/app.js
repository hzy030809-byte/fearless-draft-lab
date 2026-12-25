// UI layer: draft state machine + rendering. Engine logic lives in engine.js.
(function () {
  const ENG = window.DRAFT_ENGINE;
  const $ = id => document.getElementById(id);
  let state = load() || fresh();

  function fresh() {
    return { gameNumber: 1, ourSide: "blue", blue: [], red: [], bans: [],
             fearlessLocked: [], step: 0 };
  }
  function load() { try { return JSON.parse(localStorage.getItem("fdl-state")); } catch { return null; } }
  function save() { localStorage.setItem("fdl-state", JSON.stringify(state)); }

  function turn() {
    // Simplified order: 6 bans alternating, picks, 4 bans, picks.
    const order = ENG.DRAFT_ORDER;
    if (state.step >= order.length) return null;
    const kind = order[state.step];
    if (kind === "ban") return { kind, side: state.step % 2 === 0 ? "blue" : "red" };
    return { kind: "pick", side: kind };
  }

  function ctx() {
    const ours = state.ourSide === "blue" ? state.blue : state.red;
    const theirs = state.ourSide === "blue" ? state.red : state.blue;
    return { allies: ours, enemies: theirs, banned: state.bans,
             fearlessLocked: state.fearlessLocked,
             role: $("next-role").value || null, gameNumber: state.gameNumber };
  }

  function unavailable(name) {
    return [...state.blue, ...state.red, ...state.bans, ...state.fearlessLocked].includes(name);
  }

  function choose(name) {
    const t = turn(); if (!t || unavailable(name)) return;
    if (t.kind === "ban") state.bans.push(name);
    else state[t.side].push(name);
    state.step++; save(); render();
  }

  function renderList(id, names) {
    $(id).innerHTML = names.map(n => `<li>${n} <small class="muted">${ENG.byName[n].roles.join("/")}</small></li>`).join("") || '<li class="muted">—</li>';
  }

  function render() {
    $("game-number").value = state.gameNumber;
    $("our-side").value = state.ourSide;
    renderList("blue-picks", state.blue);
    renderList("red-picks", state.red);
    renderList("bans", state.bans);
    $("locked-list").textContent = state.fearlessLocked.length
      ? "Fearless-locked from earlier games: " + state.fearlessLocked.join(", ") : "";
    const t = turn();
    $("turn-indicator").textContent = t
      ? `Step ${state.step + 1}/${ENG.DRAFT_ORDER.length}: ${t.side} ${t.kind} — click a champion below.`
      : "Draft complete. Finish the game to lock these picks for the series.";

    const q = $("champ-search").value.toLowerCase();
    $("champ-grid").innerHTML = ENG.dataset.champions
      .filter(c => c.name.toLowerCase().includes(q))
      .map(c => `<button class="champ" data-name="${c.name}" ${unavailable(c.name) ? "disabled" : ""}>
                   ${c.name}<small>${c.roles.join("/")} · meta ${c.meta} · ${c.dmg}</small></button>`)
      .join("");
    document.querySelectorAll(".champ").forEach(b =>
      b.addEventListener("click", () => choose(b.dataset.name)));

    const c = ctx();
    $("pick-recs").innerHTML = ENG.recommend(c).map(r =>
      `<li><span class="score">${r.total}</span> ${r.name}
         <div class="why">${r.breakdown.join(" · ")}</div>
         <div class="constraints">⚖ ${r.constraints.summary}</div></li>`).join("");
    $("ban-recs").innerHTML = ENG.recommendBans(c).map(r =>
      `<li><span class="score">${r.value}</span> ${r.name}
         <div class="why">${r.why}</div>
         <div class="constraints">⚖ ${r.constraints.summary}</div></li>`).join("");
  }

  function renderScouting() {
    const m = ENG.dataset.opponent.macro;
    const row = (label, v, max = 100) =>
      `<div>${label}: <b>${v}</b><div class="bar"><div style="width:${Math.min(100, v / max * 100)}%"></div></div></div>`;
    $("macro").innerHTML = `<h3>${ENG.dataset.opponent.team}</h3>` +
      row("First dragon %", m.firstDragonPct) + row("First herald %", m.firstHeraldPct) +
      row("First tower %", m.firstTowerPct) + row("Early aggression", m.earlyAggression) +
      row("Late scaling", m.lateScaling) +
      `<p class="muted">Avg game ${m.avgGameMinutes} min · dragon soul rate ${m.dragonSoulRatePct}% · baron setup ${m.baronSetupScore}/100</p>`;
    $("players").innerHTML = ENG.dataset.opponent.players.map(p =>
      `<h3>${p.role} — ${p.ign}</h3><p class="muted">${p.tendency}</p>` +
      Object.entries(p.pool).sort((a, b) => b[1] - a[1])
        .map(([n, v]) => row(`${n} comfort`, v)).join("")).join("");
  }

  $("champ-search").addEventListener("input", render);
  $("next-role").addEventListener("change", render);
  $("game-number").addEventListener("change", e => { state.gameNumber = +e.target.value; save(); render(); });
  $("our-side").addEventListener("change", e => { state.ourSide = e.target.value; save(); render(); });
  $("finish-game").addEventListener("click", () => {
    state.fearlessLocked = [...new Set([...state.fearlessLocked, ...state.blue, ...state.red])];
    state.blue = []; state.red = []; state.bans = []; state.step = 0;
    state.gameNumber = Math.min(5, state.gameNumber + 1);
    save(); render();
  });
  $("reset-series").addEventListener("click", () => { state = fresh(); save(); render(); });
  $("export-state").addEventListener("click", () => {
    $("export-out").textContent = JSON.stringify(state, null, 2);
  });

  // Dataset switch: synthetic benchmark A/B (see docs/DATA.md). Persisted
  // separately from draft state so a series can be re-scored under either.
  const savedDataset = localStorage.getItem("fdl-dataset");
  if (savedDataset) { try { ENG.setDataset(savedDataset); } catch { /* keep baseline */ } }
  $("dataset").value = ENG.datasetKey;
  $("dataset").addEventListener("change", e => {
    ENG.setDataset(e.target.value);
    localStorage.setItem("fdl-dataset", e.target.value);
    renderScouting(); render();
  });

  renderScouting(); render();
})();
