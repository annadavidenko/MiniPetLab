// Mini Pet Lab v38/v39: Mix & Match Matrix + Mega Master Quiz (+ v39 sub-types, display-tank card, Starter Trio print). Runs in the browser only; nothing is sent anywhere.
(function () {
  "use strict";
  if (typeof MATRIX === "undefined" || !document.getElementById("view-matrix")) return;
  const esc = (t) => escapeHtml(String(t == null ? "" : t));
  const SP = (id) => SPECIES_BY_ID37[mxParent(id)] || {};
  const PID = (id) => mxParent(id);
  const pickable = (id) => !MX_SUB_PARENTS.has(id);
  const LV = { green: ["✓ Compatible", "mx-green"], amber: ["⚠ Caution", "mx-amber"], red: ["✕ Incompatible", "mx-red"] };
  const MAX = 6;
  let picks = [];

  // ---------- picker ----------
  const GROUPS = [["Freshwater fish", (m) => m.w === "fresh" && m.k === "fish"], ["Freshwater shrimp, snails & crabs", (m) => m.w === "fresh" && ["shrimp", "snail", "crab"].includes(m.k)],
    ["Aquatic amphibians & turtles", (m) => m.w === "fresh" && ["amphib", "turtle"].includes(m.k)], ["Brackish", (m) => m.w === "brackish" || m.w === "brsalt"],
    ["Saltwater", (m) => m.w === "salt"], ["Aquarium plants & support", (m) => (m.w === "fresh" || m.w === "any") && m.r === "plant"],
    ["Bioactive & aquarium templates", (m) => m.r === "biome"], ["Vivarium reptiles", (m) => m.w === "land" && m.k === "reptile"],
    ["Vivarium amphibians", (m) => m.w === "land" && m.k === "amphib"], ["Land inverts & crabs", (m) => (m.w === "land" || m.w === "palu") && ["invert", "crab"].includes(m.k) && m.r === "animal"],
    ["Cleanup crew (land)", (m) => m.r === "cuc" && m.w === "land"], ["Vivarium plants", (m) => m.w === "land" && m.r === "plant"]];
  const sel = $("mxSelect");
  const used = new Set();
  sel.innerHTML = `<option value="">Choose an animal, plant or setup…</option>` + GROUPS.map(([label, f]) => {
    const ids = MATRIX_IDS.filter((id) => pickable(id) && !used.has(id) && f(MATRIX[id])).sort((a, b) => mxName(a).localeCompare(mxName(b)));
    ids.forEach((id) => used.add(id));
    return ids.length ? `<optgroup label="${esc(label)}">${ids.map((id) => `<option value="${id}">${esc(mxName(id))}</option>`).join("")}</optgroup>` : "";
  }).join("");

  function setPicks(ids, push) {
    picks = ids.filter((id, i) => MATRIX[id] && ids.indexOf(id) === i).slice(0, MAX);
    renderPicks();
    if (push !== false) {
      const h = "matrix" + (picks.length ? "?ids=" + picks.join(",") : "");
      if (location.hash.slice(1) !== h) history.replaceState(null, "", "#" + h);
    }
  }
  function renderPicks() {
    $("mxChips").innerHTML = picks.map((id) => `<span class="mx-chip"><a href="#plan/${PID(id)}" data-mxgo="${PID(id)}">${esc(mxName(id))}</a><button type="button" class="mx-x" data-mxdel="${id}" aria-label="Remove ${esc(mxName(id))}">×</button></span>`).join("");
    $("mxAdd").disabled = picks.length >= MAX;
    $("mxCount").textContent = picks.length >= MAX ? `${MAX} of ${MAX}: remove one to add another` : `${picks.length} of ${MAX} picked${picks.length < 2 ? " (pick at least 2)" : ""}`;
    renderResult();
  }
  function renderResult() {
    const box = $("mxResult");
    if (picks.length < 2) { box.innerHTML = ""; return; }
    const r = matrixCheck(picks), [lbl, cls] = LV[r.level];
    const rng = (x, u) => (!x ? "n/a" : x === "none" ? "none shared" : `${x[0]}–${x[1]}${u}`);
    box.innerHTML = `<div class="mx-summary ${cls}"><strong>${lbl}</strong> <span>${r.level === "green" ? "No conflicts in the listed fields." : r.level === "amber" ? "Possible with care: read the cautions." : "These shouldn't share a tank or enclosure."}</span></div>` +
      `<dl class="mx-facts"><div><dt>Shared temperature</dt><dd>${rng(r.temp, "°C")}</dd></div><div><dt>Shared pH</dt><dd>${rng(r.ph, "")}</dd></div><div><dt>Shared hardness</dt><dd>${rng(r.gh, " dGH")}</dd></div><div><dt>Smallest tank or enclosure</dt><dd>${r.minGal ? `about ${r.minGal} US gal (${Math.round(r.minGal * 3.785)} L)` : "n/a"}</dd></div></dl>` +
      (r.notes.length ? `<ul class="mx-notes">${r.notes.map((n) => `<li>${esc(n)}</li>`).join("")}</ul>` : "") +
      `<h4>Pair by pair</h4><ol class="mx-pairs">${r.pairs.map((p) => `<li class="${LV[p.level][1]}"><span class="mx-badge">${LV[p.level][0]}</span> <strong>${esc(mxName(p.a))} + ${esc(mxName(p.b))}</strong><ul>${p.reasons.map(([l, t]) => `<li class="mx-r-${l}">${esc(t)}</li>`).join("")}</ul></li>`).join("")}</ol>` +
      `<p class="small-muted">Checked against each sheet's own specs (water type, temperature, pH, hardness, temperament, zone, diet and who eats whom). Guild sheets cover several species, so check the exact animal. Not a guarantee: individual animals vary.</p>` +
      `<div class="mx-cardbar"><label for="mxLabel">Tank label for the card (optional)</label><input id="mxLabel" maxlength="40" autocomplete="off" value="${esc(tankLabel)}" placeholder="e.g. Display 3 · Shrimp wall" /><button type="button" class="btn btn-ghost" id="mxPrintCard">Print display-tank card</button></div>`;
  }
  let tankLabel = "";
  const SITE = "https://minipetlab.com/";
  const shareUrl = (ids) => `${SITE}#matrix?ids=${ids.join(",")}`;
  const qr = (url, label) => (typeof MPLQR !== "undefined" ? MPLQR.svg(url, label) : "");
  const LVP = { green: "✓ COMPATIBLE", amber: "⚠ CAUTION", red: "✕ INCOMPATIBLE" };
  const today = () => { const d = new Date(nowMs()); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
  const SUB_SCI = { "tanganyika-cichlids.shell": "Neolamprologus multifasciatus, N. similis, N. ocellatus", "tanganyika-cichlids.rock": "Julidochromis, Neolamprologus, Altolamprologus", "tanganyika-cichlids.tropheus": "Tropheus spp.", "tanganyika-cichlids.frontosa": "Cyphotilapia frontosa / C. gibberosa",
    "catfish-oddballs.glass": "Kryptopterus vitreolus", "catfish-oddballs.twig": "Farlowella vittata", "catfish-oddballs.garra": "Garra flavatra", "catfish-oddballs.synosoft": "Synodontis nigriventris", "catfish-oddballs.synorift": "Synodontis multipunctatus, S. petricola" };
  const sciOf = (id) => { const t = SUB_SCI[id] || SP(id).sci || ""; return t.length > 60 ? t.slice(0, 58).replace(/[ ,;]+\S*$/, "") + "…" : t; };
  const rngP = (x, u) => (!x ? "n/a" : x === "none" ? "none shared" : `${x[0]}–${x[1]}${u}`);
  // One Letter page, black and white: matrix result + QR back to the live check.
  function displayCardHtml(ids) {
    const r = matrixCheck(ids), url = shareUrl(r.ids);
    const keep = r.pairs.length > 10 ? 1 : r.pairs.length > 6 ? 2 : 3;
    const pairs = r.pairs.map((p) => `<li><strong>${LVP[p.level].split(" ")[0]} ${esc(mxName(p.a))} + ${esc(mxName(p.b))}:</strong> ${esc(p.reasons.slice(0, keep).map((x) => x[1]).join(" "))}${p.reasons.length > keep ? " (+ more on the live check)" : ""}</li>`).join("");
    return `<article class="mxp-card"><header class="mxp-head"><div><p class="mxp-kicker">Display tank · Mix &amp; Match check</p><h2>${esc(tankLabel || "Who lives in this tank?")}</h2>
      <p class="mxp-verdict mxp-${r.level}">${LVP[r.level]}</p></div><div class="mxp-qr">${qr(url, "QR code: open this tankmate check")}<span>Scan to see the live check</span></div></header>
      <ul class="mxp-animals${r.ids.length > 3 ? " mxp-two" : ""}">${r.ids.map((id) => `<li><strong>${esc(mxName(id))}</strong> <em>${esc(sciOf(id))}</em> · ${esc(SP(id).difficulty || "")}</li>`).join("")}</ul>
      <dl class="mxp-facts"><div><dt>Shared temperature</dt><dd>${rngP(r.temp, "°C")}</dd></div><div><dt>Shared pH</dt><dd>${rngP(r.ph, "")}</dd></div><div><dt>Shared hardness</dt><dd>${rngP(r.gh, " dGH")}</dd></div><div><dt>Smallest tank</dt><dd>${r.minGal ? `about ${r.minGal} US gal (${Math.round(r.minGal * 3.785)} L)` : "n/a"}</dd></div></dl>
      ${r.notes.length ? `<ul class="mxp-notes">${r.notes.map((n) => `<li>${esc(n)}</li>`).join("")}</ul>` : ""}
      <h3>Pair by pair</h3><ol class="mxp-pairs${r.pairs.length > 6 ? " mxp-dense" : ""}">${pairs}</ol>
      <p class="mxp-foot">Checked ${today()} against each care sheet's specs (water, temperature, pH, hardness, temperament, diet). Guild sheets cover several species: check the exact animal. Not a guarantee. minipetlab.com · free, no ads, no tracking · CC BY 4.0</p></article>`;
  }
  $("mxResult").addEventListener("input", (e) => { if (e.target.id === "mxLabel") tankLabel = e.target.value.slice(0, 40); });
  $("mxResult").addEventListener("click", (e) => { if (e.target.id === "mxPrintCard" && picks.length >= 2) soloPrint(displayCardHtml(picks)); });
  $("mxAdd").addEventListener("click", () => { if (sel.value) { setPicks(picks.concat(sel.value)); sel.value = ""; sel.focus(); } });
  sel.addEventListener("change", () => { $("mxAdd").disabled = !sel.value || picks.length >= MAX; });
  $("mxClear").addEventListener("click", () => setPicks([]));
  document.addEventListener("click", (e) => {
    const d = e.target.closest && e.target.closest("[data-mxdel]");
    if (d) { setPicks(picks.filter((x) => x !== d.dataset.mxdel)); return; }
    const g = e.target.closest && e.target.closest("[data-mxgo]");
    if (g) { e.preventDefault(); go("plan/" + g.dataset.mxgo); return; }
    const o = e.target.closest && e.target.closest("[data-mxopen]");
    if (o) { setPicks(o.dataset.mxopen.split(",")); $("mxResult").scrollIntoView({ block: "start", behavior: prefersCalm() ? "auto" : "smooth" }); }
  });
  function fromHash() {
    const m = location.hash.match(/^#matrix\?ids=([a-z0-9,.-]+)/);
    if (m) setPicks(m[1].split(","), false);
  }
  window.addEventListener("hashchange", () => { if (location.hash.startsWith("#matrix")) fromHash(); });
  fromHash(); renderPicks();

  // ---------- Mega Master Quiz: Starter Trio / Ecosystem Bundle ----------
  const SPACE = { nano: 10, small: 20, medium: 40, large: 75, xl: 9999 };
  const SETUPS = {
    community: { label: "Freshwater community", w: ["fresh"], f: (m) => m.b.includes("community") && !m.b.includes("cool") && !m.b.includes("rift") && m.t && m.t[0] <= 25 && m.t[1] >= 23 },
    soft: { label: "Soft / blackwater planted", w: ["fresh"], f: (m) => m.b.includes("soft") || m.b.includes("blackwater"), template: "blackwater-tannin-biotope" },
    hard: { label: "Hard water & rift lake", w: ["fresh"], f: (m) => m.b.includes("rift") || m.b.includes("hard") },
    cool: { label: "Cool water (no heater)", w: ["fresh"], f: (m) => m.b.includes("cool") },
    brackish: { label: "Brackish", w: ["brackish", "brsalt"], f: () => true },
    reef: { label: "Saltwater reef", w: ["salt"], f: (m) => m.b.includes("reef") },
    fowlr: { label: "Saltwater fish-only (big)", w: ["salt"], f: (m) => m.b.includes("fowlr") },
    palu: { label: "Paludarium (land + water)", w: ["land", "palu"], f: (m) => m.b.includes("palu"), template: "paludarium-riparium" },
    tropical: { label: "Tropical vivarium", w: ["land", "palu"], f: (m) => m.b.includes("tropical"), template: "tropical-bioactive-vivarium" },
    arid: { label: "Arid vivarium", w: ["land"], f: (m) => m.b.includes("arid"), template: "arid-bioactive-enclosure" },
    temperate: { label: "Temperate vivarium", w: ["land"], f: (m) => m.b.includes("temperate"), template: "temperate-woodland-bioactive" }
  };
  const DIFF = { Beginner: 1, Intermediate: 2, Advanced: 3, "Think twice": 4 };
  const TIME = { low: 1, med: 2, high: 3 };
  const radios = (name, opts, def) => opts.map(([v, l]) => `<label class="mega-opt"><input type="radio" name="${name}" value="${v}"${v === def ? " checked" : ""} /> <span>${esc(l)}</span></label>`).join("");
  $("megaSpace").innerHTML = radios("space", [["nano", "Nano (≤10 gal / 38 L)"], ["small", "Small (≤20 gal / 75 L)"], ["medium", "Medium (≤40 gal / 150 L)"], ["large", "Large (≤75 gal / 285 L)"], ["xl", "Extra large (75+ gal)"]], "small");
  $("megaSetup").innerHTML = radios("setup", Object.entries(SETUPS).map(([k, v]) => [k, v.label]).concat([["any", "Surprise me (any)"]]), "community");
  $("megaEffort").innerHTML = radios("effort", [["low", "Low effort"], ["med", "Medium effort"], ["high", "High effort is fine"]], "low");
  const regSel = $("megaRegion");
  regSel.innerHTML = REGIONS.map(([k, l]) => `<option value="${k}">${esc(l)}</option>`).join("");
  regSel.value = getRegion();
  regSel.addEventListener("change", () => { store.set("mpl_place", regSel.value); const rs = $("regionSelect"); if (rs) rs.value = regSel.value; });

  const val = (name) => (document.querySelector(`#megaForm input[name="${name}"]:checked`) || {}).value;
  const herp = (m) => ["reptile", "amphib", "turtle"].includes(m.k);
  function allowed(id, ctx) {
    const m = MATRIX[id], sp = SP(id), why = [];
    if (!sp.id) return null;
    if (m.gal > SPACE[ctx.space]) return null;
    const tier = effortTier(sp);   // shared with the care sheets' setup-effort badge
    if (ctx.effort === "low" && tier !== "low") return null;
    if (ctx.effort === "med" && tier === "high") return null;
    if ((ctx.kids || ctx.immune) && (herp(m) || mxHas(m, "venomous") || mxHas(m, "venomousMild") || mxHas(m, "palytoxin") || mxHas(m, "toxicSkin"))) return null;
    if (ctx.novenom && (mxHas(m, "venomous") || mxHas(m, "venomousMild") || mxHas(m, "toxicSkin") || mxHas(m, "palytoxin"))) return null;
    if (ctx.nolive && m.w === "land" && m.r === "animal" && m.d === "C") return null;
    if (ctx.region) {
      const rs = regionStatus(PID(id), ctx.region);
      if (rs && rs.status === "notallowed") return null;
      if (rs && (rs.status === "unknown" || rs.status === "permit")) why.push(`${REGION_SHORT[ctx.region]}: ${rs.chip.replace(/^[^A-Za-z]+/, "")}`);
    }
    return why;
  }
  const PLANT_PREF = ["functional-aquarium-plants", "chaetomorpha-refugium", "red-mangrove-seedling", "nerve-plant", "jewel-orchid", "air-plants", "closed-moss-terrarium", "java-moss-jar", "marimo-moss-ball"];
  const KIND_PREF = { fish: 1, amphib: 1, reptile: 1, turtle: 2, crab: 3, invert: 3, shrimp: 3, snail: 4 };
  function bestPartner(mainId, pool, pref) {
    let best = null;
    pool.forEach((id) => {
      if (id === mainId) return;
      const pi = pref ? pref.indexOf(id) : -1;
      const lvl = matrixPair(mainId, id).level, score = MX_RANK[lvl] * 100 + (pref ? (pi < 0 ? 50 : pi) : MATRIX[id].gal);
      if (lvl !== "red" && (!best || score < best.score)) best = { id, lvl, score };
    });
    return best;
  }
  let lastBundles = [], lastCtx = null;
  const EFFORT_TXT = { low: "Low effort", med: "Medium effort", high: "High effort is fine" };
  const SPACE_TXT = { nano: "Nano (≤10 gal / 38 L)", small: "Small (≤20 gal / 75 L)", medium: "Medium (≤40 gal / 150 L)", large: "Large (≤75 gal / 285 L)", xl: "Extra large (75+ gal)" };
  // Specs-only setup and shopping list for one bundle: one Letter page, black and white, no prices or brands.
  function trioHtml(b, ctx) {
    const main = SP(b.main), r = b.check, url = shareUrl(b.ids);
    const box = (t) => `<li><span class="mxp-box" aria-hidden="true"></span>${esc(t)}</li>`;
    const gear = (main.trip1Simple || []).slice(0, 7), first = (main.trip2 || []).slice(0, 4);
    const crew = [b.plant ? `Plant / hardscape role: ${mxName(b.plant.id)}` : "Hardscape only", b.cuc ? `Cleanup crew: ${mxName(b.cuc.id)}` : null].filter(Boolean).concat(b.hard.length ? [`Hardscape: ${b.hard.join(", ")}`] : []);
    const warn = (b.cautions || []).concat(r.notes).concat(main.waitNote ? [main.waitNote] : []);
    return `<article class="mxp-card mxp-trio"><header class="mxp-head"><div><p class="mxp-kicker">Starter Trio · ${esc(b.setup)}</p><h2>${esc(mxName(b.main))}</h2>
      <p class="mxp-verdict mxp-${r.level}">${LVP[r.level]} · ${esc(main.difficulty || "")}</p><p class="mxp-sub">${esc(SPACE_TXT[ctx.space] || "")} · ${esc(EFFORT_TXT[ctx.effort] || "")} · effort tiers, never prices</p></div>
      <div class="mxp-qr">${qr(url, "QR code: open this Starter Trio check")}<span>Scan for the live check and care sheets</span></div></header>
      <dl class="mxp-facts"><div><dt>Temperature</dt><dd>${rngP(r.temp, "°C")}</dd></div><div><dt>pH</dt><dd>${rngP(r.ph, "")}</dd></div><div><dt>Hardness</dt><dd>${rngP(r.gh, " dGH")}</dd></div><div><dt>Smallest tank or enclosure</dt><dd>${r.minGal ? `about ${r.minGal} US gal (${Math.round(r.minGal * 3.785)} L)` : "n/a"}</dd></div></dl>
      <div class="mxp-cols"><section><h3>Setup (specs only)</h3><ul class="mxp-list">${gear.map(box).join("")}</ul></section>
      <section><h3>First animals &amp; plants</h3><ul class="mxp-list">${first.map(box).join("")}${crew.map(box).join("")}</ul></section></div>
      ${warn.length ? `<h3>Before you buy</h3><ul class="mxp-notes">${warn.slice(0, 5).map((w) => `<li>${esc(w)}</li>`).join("")}</ul>` : ""}
      <p class="mxp-foot">Full care sheet: minipetlab.com/#plan/${esc(PID(b.main))} · Built ${today()} from each sheet's specs; check shelf labels in store. Not a guarantee. Free, no ads, no tracking · CC BY 4.0</p></article>`;
  }
  document.addEventListener("click", (e) => {
    const t = e.target.closest && e.target.closest("[data-trioprint]");
    if (t && lastBundles[+t.dataset.trioprint]) soloPrint(trioHtml(lastBundles[+t.dataset.trioprint], lastCtx));
  });
  function build(e) {
    if (e) e.preventDefault();
    const ctx = { space: val("space") || "small", setup: val("setup") || "community", effort: val("effort") || "low", region: regSel.value,
      kids: $("megaKids").checked, immune: $("megaImmune").checked, nolive: $("megaNoLive").checked, novenom: $("megaNoVenom").checked, pets: $("megaPets").checked };
    const setups = ctx.setup === "any" ? Object.keys(SETUPS) : [ctx.setup];
    const bundles = [], seen = new Set();
    setups.forEach((sk) => {
      const S = SETUPS[sk];
      const ok = (id) => S.w.includes(MATRIX[id].w) || MATRIX[id].w === "any";
      const mains = MATRIX_IDS.filter((id) => { const m = MATRIX[id]; return m.r === "animal" && pickable(id) && ok(id) && S.f(m) && !["snail"].includes(m.k) && allowed(id, ctx) !== null; })
        .sort((a, b) => ((KIND_PREF[MATRIX[a].k] || 3) - (KIND_PREF[MATRIX[b].k] || 3)) || ((DIFF[SP(a).difficulty] || 2) - (DIFF[SP(b).difficulty] || 2)) || (MATRIX[a].gal - MATRIX[b].gal) || mxName(a).localeCompare(mxName(b)));
      mains.forEach((mainId) => {
        if (seen.has(mainId) || bundles.length >= (ctx.setup === "any" ? 6 : 3)) return;
        const m = MATRIX[mainId];
        const plants = MATRIX_IDS.filter((id) => MATRIX[id].r === "plant" && (MATRIX[id].w === m.w || (m.w === "palu" && MATRIX[id].w === "land") || (m.w === "brackish" && MATRIX[id].w === "brsalt")));
        const crew = MATRIX_IDS.filter((id) => { const c = MATRIX[id]; return id !== mainId && ((c.r === "cuc" && c.w !== "any") || (c.r === "animal" && ["snail", "shrimp", "crab"].includes(c.k) && c.gal <= SPACE[ctx.space])) && (c.w === m.w || (m.w === "palu" && c.w === "land")) && allowed(id, ctx) !== null; });
        const plant = bestPartner(mainId, plants, PLANT_PREF), cuc = bestPartner(mainId, crew);
        const ids = [mainId].concat(S.template && MATRIX[S.template] ? [S.template] : [], plant ? [plant.id] : [], cuc ? [cuc.id] : []);
        const check = matrixCheck(ids);
        if (check.level === "red") return;
        seen.add(mainId);
        const eco = (typeof ECO !== "undefined" && ECO[PID(mainId)]) || {};
        bundles.push({ setup: S.label, main: mainId, template: S.template, plant, cuc, check, cautions: allowed(mainId, ctx), hard: (eco.hard || []).slice(0, 3), ids });
      });
    });
    lastBundles = bundles; lastCtx = ctx;
    const out = $("megaOut");
    if (!bundles.length) { out.innerHTML = `<p class="mx-none">No match with these filters. Try a bigger space, a higher effort level, or "Surprise me".</p>`; return; }
    const link = (id) => `<a href="#plan/${PID(id)}" data-mxgo="${PID(id)}">${esc(mxName(id))}</a>`;
    out.innerHTML = `<p class="small-muted">${bundles.length} starter ${bundles.length === 1 ? "bundle" : "bundles"} that pass the matrix${ctx.pets ? " · cats or dogs at home: lid locked and the tank on a sturdy stand" : ""}.</p>` + bundles.map((b) => {
      const [lbl, cls] = LV[b.check.level];
      return `<article class="mega-card ${cls}"><header><span class="mx-badge">${lbl}</span> <span class="small-muted">${esc(b.setup)}</span></header>
        <dl class="mega-trio"><div><dt>Main animal</dt><dd>${link(b.main)} <span class="small-muted">· ${esc(SP(b.main).difficulty)}</span></dd></div>
        <div><dt>Plant / hardscape role</dt><dd>${b.plant ? link(b.plant.id) : "Hardscape only"}${b.template ? ` · setup: ${link(b.template)}` : ""}${b.hard.length ? `<br><span class="small-muted">Hardscape: ${esc(b.hard.join(", "))}</span>` : ""}</dd></div>
        <div><dt>Cleanup crew</dt><dd>${b.cuc ? link(b.cuc.id) : `<span class="small-muted">None: ${esc(mxName(b.main))} would eat or outcompete them. Rely on routine cleaning.</span>`}</dd></div></dl>
        ${b.cautions && b.cautions.length ? `<p class="mega-caution">Region check: ${esc(b.cautions.join(" · "))}</p>` : ""}
        <p class="small-muted">Needs about ${b.check.minGal} US gal (${Math.round(b.check.minGal * 3.785)} L)${b.check.temp && b.check.temp !== "none" ? ` · ${b.check.temp[0]}–${b.check.temp[1]}°C` : ""}. Effort tier, not prices: check shelf costs in store.</p>
        <div class="mega-actions"><button type="button" class="pill-btn" data-mxopen="${b.ids.join(",")}">See the pair-by-pair check</button> <button type="button" class="pill-btn" data-trioprint="${bundles.indexOf(b)}">Print Starter Trio (1 page)</button></div></article>`;
    }).join("");
  }
  $("megaForm").addEventListener("submit", build);
})();
