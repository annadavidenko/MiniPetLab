// Mini Pet Lab — Staff Counter Sheets. Static, no tracking, nothing sent anywhere.
(function () {
  "use strict";
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const norm = (s) => String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9 ]+/g, " ").replace(/\s+/g, " ").trim();
  const store = {
    get: (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* private mode */ } }
  };
  const CONTACT = ["hello", "minipetlab.com"].join("@");
  document.querySelectorAll(".mail-link").forEach((a) => { a.href = "mailto:" + CONTACT; a.textContent = CONTACT; });

  // ---------- data joins ----------
  const BASE = {};
  (typeof SPECIES_DATA !== "undefined" ? SPECIES_DATA : []).forEach((s) => { BASE[s.id] = s; });
  const SPECS = STAFF_SPECS.map((s) => Object.assign({}, s, {
    name: BASE[s.id] ? BASE[s.id].name : s.id,
    sci: BASE[s.id] ? BASE[s.id].sci : "",
    level: BASE[s.id] ? BASE[s.id].difficulty : ""
  }));
  const byId = {};
  SPECS.forEach((s) => { byId[s.id] = s; });

  // Search index: every name → species (or a trade-name note)
  const INDEX = [];
  SPECS.forEach((s) => {
    [s.name, s.sci, s.id].concat(s.other || []).forEach((n, i) => {
      if (n) INDEX.push({ key: norm(n), label: n, sp: s, primary: i === 0 });
    });
  });
  STAFF_TRADE_NAMES.forEach((t) => t.names.forEach((n) => INDEX.push({ key: norm(n), label: n, trade: t })));

  function search(q) {
    const k = norm(q);
    if (!k) return [];
    const scored = [];
    INDEX.forEach((e) => {
      let score = 0;
      if (e.key === k) score = 100;
      else if (e.key.startsWith(k)) score = 80;
      else if (e.key.split(" ").some((w) => w.startsWith(k))) score = 60;
      else if (k.length >= 3 && e.key.includes(k)) score = 40;
      else if (k.length >= 4 && k.split(" ").every((w) => e.key.includes(w))) score = 30;
      if (score) scored.push(Object.assign({ score: score + (e.primary ? 5 : 0) }, e));
    });
    scored.sort((a, b) => b.score - a.score);
    const seen = new Set(), out = [];
    scored.forEach((e) => {
      const id = e.sp ? "sp:" + e.sp.id : "tr:" + e.trade.names[0];
      if (seen.has(id)) return;
      seen.add(id); out.push(e);
    });
    return out.slice(0, 6);
  }

  // ---------- state ----------
  const state = { id: null, mode: store.get("mpl_staff_mode") === "pro" ? "pro" : "floor", region: false };

  // ---------- search UI ----------
  const q = $("q"), results = $("results");
  function renderResults() {
    const list = search(q.value);
    if (!q.value.trim()) { results.innerHTML = ""; return; }
    if (!list.length) {
      results.innerHTML = `<p class="no-match">No match for “${esc(q.value)}”. Try another name, or ask a lead. <span class="small-muted">Not every animal is in the catalog yet.</span></p>`;
      return;
    }
    results.innerHTML = list.map((e, i) => e.sp
      ? `<button type="button" class="result" data-id="${esc(e.sp.id)}"${i === 0 ? ' data-first="1"' : ""}><strong>${esc(e.sp.name)}</strong>${norm(e.label) !== norm(e.sp.name) ? ` <span class="matched">matched “${esc(e.label)}”</span>` : ""}<span class="r-sci">${esc(e.sp.sci)}</span></button>`
      : `<div class="result trade"${i === 0 ? ' data-first="1"' : ""}><strong>“${esc(e.label)}”</strong> <span class="flag-pill">Check name</span><p>${esc(e.trade.note)}</p></div>`
    ).join("");
  }
  q.addEventListener("input", renderResults);
  q.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      const first = results.querySelector("[data-first]");
      if (first && first.dataset.id) { e.preventDefault(); open(first.dataset.id); }
    }
    if (e.key === "Escape") { q.value = ""; renderResults(); }
  });
  results.addEventListener("click", (e) => { const b = e.target.closest("[data-id]"); if (b) open(b.dataset.id); });

  // ---------- quick picks + browse ----------
  $("quickPicks").innerHTML = SPECS.filter((s) => s.quick).map((s) => `<button type="button" class="chip" data-id="${s.id}">${esc(shortName(s))}</button>`).join("");
  function shortName(s) { return s.name.replace(" Colony", "").replace(" Group", "").replace("Nerite & Mystery Snails", "Snails").replace("White Cloud Mountain Minnows", "White Clouds").replace("African Dwarf Frogs", "Dwarf Frogs"); }
  // ---------- v37 Store Pack: what this store stocks (saved in this browser only) ----------
  const readJSON = (k, d) => { try { const v = JSON.parse(store.get(k) || "null"); return v == null ? d : v; } catch (e) { return d; } };
  const pack = new Set(readJSON("mpl_storepack", []).filter((id) => byId[id]));
  const savePack = () => store.set("mpl_storepack", JSON.stringify(SPECS.filter((s) => pack.has(s.id)).map((s) => s.id)));
  let hostNotes = cleanHostNotes(readJSON("mpl_storenotes", {})).notes;
  const hasNotes = () => Object.keys(hostNotes).length > 0;

  let group = pack.size ? "pack" : "all";
  function renderBrowse() {
    if (group === "pack" && !pack.size) group = "all";
    const groups = (pack.size ? [["pack", `★ My pack (${pack.size})`]] : []).concat(STAFF_GROUPS);
    $("groupChips").innerHTML = groups.map(([k, l]) => `<button type="button" class="chip chip-sm" data-group="${k}" aria-pressed="${k === group}">${esc(l)}</button>`).join("");
    $("browseList").innerHTML = SPECS.filter((s) => group === "all" || (group === "pack" ? pack.has(s.id) : s.group === group)).map((s) => `<button type="button" class="chip chip-ghost" data-id="${s.id}">${esc(shortName(s))}</button>`).join("");
    const mine = SPECS.filter((s) => pack.has(s.id));
    $("packRow").hidden = !mine.length;
    $("packRowLabel").textContent = `My pack (${mine.length})`;
    $("packPicks").innerHTML = mine.map((s) => `<button type="button" class="chip" data-id="${s.id}">${esc(shortName(s))}</button>`).join("");
  }
  document.addEventListener("click", (e) => {
    const g = e.target.closest("[data-group]");
    if (g) { group = g.dataset.group; renderBrowse(); return; }
    const c = e.target.closest(".chip[data-id]");
    if (c) open(c.dataset.id);
  });

  // Pack checklist, grouped like the browse chips, with a filter
  const packQ = $("packQ");
  function packMatches(s) {
    const k = norm(packQ.value);
    return !k || [s.name, s.sci, s.id].concat(s.other || []).some((n) => norm(n).includes(k));
  }
  function renderPackList() {
    const html = STAFF_GROUPS.filter(([k]) => k !== "all").map(([k, l]) => {
      const items = SPECS.filter((s) => s.group === k && packMatches(s));
      if (!items.length) return "";
      return `<fieldset class="pack-group"><legend>${esc(l)}</legend>${items.map((s) => `<label class="pack-item"><input type="checkbox" value="${s.id}"${pack.has(s.id) ? " checked" : ""} /> <span>${esc(s.name)}</span></label>`).join("")}</fieldset>`;
    }).join("");
    $("packList").innerHTML = html || `<p class="no-match">No animals match “${esc(packQ.value)}”.</p>`;
  }
  function packChanged() {
    savePack();
    $("packCount").textContent = `${pack.size} picked${pack.size ? ` · ${Math.ceil(pack.size / TAGS_PER_PAGE)} tag page${pack.size > TAGS_PER_PAGE ? "s" : ""}` : ""}`;
    renderBrowse();
    renderTagControls();
  }
  packQ.addEventListener("input", renderPackList);
  $("packList").addEventListener("change", (e) => {
    const cb = e.target.closest("input[type=checkbox]");
    if (!cb) return;
    if (cb.checked) pack.add(cb.value); else pack.delete(cb.value);
    packChanged();
  });
  $("packTick").addEventListener("click", () => { SPECS.filter(packMatches).forEach((s) => pack.add(s.id)); renderPackList(); packChanged(); });
  $("packClear").addEventListener("click", () => { pack.clear(); renderPackList(); packChanged(); });
  // v39: one-click presets. They only add sheets this catalog has; your own ticks stay.
  if (typeof STORE_PRESETS !== "undefined") {
    $("presetBtns").innerHTML = STORE_PRESETS.map(([k, l, ids]) => `<button type="button" class="chip chip-sm" data-preset="${k}">${esc(l)} <span class="small-muted">(${ids.filter((id) => byId[id]).length})</span></button>`).join("");
    $("presetBtns").addEventListener("click", (e) => {
      const b = e.target.closest("[data-preset]");
      if (!b) return;
      const [, label, ids] = STORE_PRESETS.find((p) => p[0] === b.dataset.preset);
      const before = pack.size;
      ids.filter((id) => byId[id]).forEach((id) => pack.add(id));
      renderPackList(); packChanged();
      $("presetMsg").textContent = `${label}: added ${pack.size - before} new (${ids.length - (pack.size - before)} were already in your pack). Pack now ${pack.size}.`;
    });
  }

  // Store notes form: validated, saved locally, carried only inside the QR link
  const HN = Object.keys(HOST_FIELDS);
  HN.forEach((k) => { $("hn_" + k).value = hostNotes[k] || ""; });
  function readNotesForm() {
    const raw = {};
    HN.forEach((k) => { raw[k] = $("hn_" + k).value; });
    const { notes, bad } = cleanHostNotes(raw);
    HN.forEach((k) => $("hn_" + k).setAttribute("aria-invalid", String(bad.includes(k))));
    hostNotes = notes;
    store.set("mpl_storenotes", JSON.stringify(notes));
    $("hnMsg").textContent = bad.length
      ? `Not added (out of range): ${bad.map((k) => `${HOST_FIELDS[k].label} ${HOST_FIELDS[k].num[0]}–${HOST_FIELDS[k].num[1]}`).join(", ")}.`
      : hasNotes() ? "Notes will be inside every new QR code (shelf tags and take-home copies)." : "";
    renderTagControls();
    if (state.id) renderSheet();
  }
  HN.forEach((k) => $("hn_" + k).addEventListener("change", readNotesForm));
  if (hasNotes()) $("hnMsg").textContent = "Notes will be inside every new QR code (shelf tags and take-home copies).";

  // QR shelf tags: 4 × 5 = 20 per Letter page, each tag keeps its ?v= version
  const TAGS_PER_PAGE = 20;
  const qrSvg = (s) => MPLQR.svg(qrUrlWithNotes(s.id, hasNotes() ? hostNotes : null), `QR code: free care sheet for ${s.name}`);
  function tagHtml(s) {
    const m = metaOf(s.id);
    return `<div class="tag"><div class="tag-qr">${qrSvg(s)}</div><div class="tag-txt"><strong class="tag-name">${esc(s.name)}</strong><em class="tag-sci">${esc(s.sci)}</em><span>${esc(s.level)} · ${esc(m.version)} · ${esc(m.factsLabel)}</span><span class="tag-scan">Scan for the free care sheet</span>${hostNotes.st ? `<span class="tag-store">${esc(hostNotes.st)}</span>` : ""}</div></div>`;
  }
  function pageHtml(items, n, of) {
    return `<section class="tag-page"><div class="tag-grid">${items.map(tagHtml).join("")}</div><p class="tag-foot">✂ Cut on the dashed lines · minipetlab.com: free, no ads, no tracking · CC BY 4.0${of > 1 ? ` · Page ${n} of ${of}` : ""}</p></section>`;
  }
  function packPages() {
    const mine = SPECS.filter((s) => pack.has(s.id)), pages = [];
    for (let i = 0; i < mine.length; i += TAGS_PER_PAGE) pages.push(mine.slice(i, i + TAGS_PER_PAGE));
    return pages;
  }
  function renderTagControls() {
    const pages = packPages(), sel = $("tagPage"), keep = sel.value;
    sel.disabled = $("tagPrintBtn").disabled = !pages.length;
    sel.innerHTML = pages.length
      ? pages.map((p, i) => `<option value="${i}">Page ${i + 1} of ${pages.length} (tags ${i * TAGS_PER_PAGE + 1}–${i * TAGS_PER_PAGE + p.length})</option>`).join("") + (pages.length > 1 ? `<option value="all">All ${pages.length} pages</option>` : "")
      : `<option value="0">Pick animals first</option>`;
    if ([...sel.options].some((o) => o.value === keep)) sel.value = keep;
    renderTagPreview();
  }
  function renderTagPreview() {
    const pages = packPages(), v = $("tagPage").value;
    if (!pages.length) { $("tagPreview").innerHTML = ""; return; }
    const idx = v === "all" ? 0 : Math.min(+v || 0, pages.length - 1);
    $("tagPreview").innerHTML = `<p class="row-label">Preview${v === "all" ? " (page 1)" : ""}</p>` + pageHtml(pages[idx], idx + 1, pages.length);
  }
  $("tagPage").addEventListener("change", renderTagPreview);
  $("tagPrintBtn").addEventListener("click", () => {
    const pages = packPages(), v = $("tagPage").value;
    if (!pages.length) return;
    const pick = v === "all" ? pages.map((p, i) => [p, i]) : [[pages[+v || 0], +v || 0]];
    $("tagPrint").innerHTML = pick.map(([p, i]) => pageHtml(p, i + 1, pages.length)).join("");
    document.body.classList.add("tags-printing");
    window.print();
  });
  window.addEventListener("afterprint", () => { document.body.classList.remove("tags-printing"); $("tagPrint").innerHTML = ""; });

  renderPackList();
  packChanged();

  // ---------- view mode ----------
  function setMode(m) {
    state.mode = m; store.set("mpl_staff_mode", m);
    document.querySelectorAll("[data-mode]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.mode === m)));
    document.body.classList.toggle("mode-pro", m === "pro");
  }
  document.querySelectorAll("[data-mode]").forEach((b) => b.addEventListener("click", () => setMode(b.dataset.mode)));
  setMode(state.mode);

  // ---------- optional regional context (off by default; hidden until notes exist) ----------
  if (Object.keys(STAFF_REGION_NOTES).length) {
    $("regionOpt").hidden = false;
    $("regionToggle").addEventListener("change", (e) => { state.region = e.target.checked; if (state.id) renderSheet(); });
  }

  // ---------- sheet ----------
  const list = (arr) => `<ul>${arr.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`;
  const isProj = (s) => s.kind === "project";
  // Trophic loop on one compact line (Light -> Substrate/Drainage -> Microfauna -> Plants -> Animal)
  const loopLine = (s) => { const ex = (typeof EXTRAS !== "undefined" && EXTRAS[s.id]) || {}; return ex.loop ? `<p class="loop-line"><strong>Trophic loop:</strong> ${ex.loop.map(([k, v]) => `${esc(k)}: ${esc(v)}`).join(" → ")}</p>` : ""; };
  function specRows(s) {
    if (isProj(s)) return (s.rows || []).filter((r) => r[1]).map(([k, v]) => `<tr><th scope="row">${esc(k)}</th><td>${esc(v)}</td></tr>`).join("") +
      (s.life ? `<tr><th scope="row">Keeps</th><td>${esc(s.life)}</td></tr>` : "");   // projects: no eats / awake / handling / water rows
    const rows = [
      ["Adult size", s.adult],
      [s.space.label, s.space.imperial === s.space.metric ? s.space.metric : `${s.space.imperial} · ${s.space.metric}`],
      ["Temperature", s.temp],
      ["Group", s.groupRule]
    ];
    const pro = [];
    if (s.water) { pro.push(["pH", s.water.ph], s.water.sal ? ["Salinity", s.water.sal] : ["GH", s.water.gh]); if (s.water.kh && s.water.kh !== "—") pro.push(["KH", s.water.kh]); }
    if (s.air) { pro.push(["Humidity", s.air.humidity], ["UVB / light", s.air.uvb]); }
    pro.push(["Waste level", s.waste], ["Lifespan", s.life]);
    return rows.map(([k, v]) => `<tr><th scope="row">${esc(k)}</th><td>${esc(v)}</td></tr>`).join("") +
      pro.map(([k, v]) => `<tr class="pro"><th scope="row">${esc(k)}</th><td>${esc(v)}</td></tr>`).join("");
  }
  // "Before you place it": 3 room bullets for this animal's group (ROOM_PROOF lives in ../data.js)
  function placeBox(s) {
    if (typeof ROOM_PROOF === "undefined") return "";
    const key = { fish: "fish", "shrimp-snails": "fish", amphibians: "amphibian", reptiles: "reptile", inverts: "invert", plants: "plant", mammals: "mammal", salt: "salt", rocks: "rock", biomes: "biome", cuc: "invert", reference: "ref" }[s.group] || "fish";
    const g = ROOM_PROOF[key] || ROOM_PROOF.fish;
    const items = g.place.concat(s.place || [], s.ptfe || s.group === "reptiles" ? ["Birds at home? Some heat bulbs have non-stick (PTFE) coatings whose fumes kill birds: use uncoated bulbs"] : []);
    return `<section class="place-box"><h3>Before you place it</h3><ul>${items.map((x) => `<li>☐ ${esc(x)}</li>`).join("")}</ul></section>`;
  }
  // CDC Salmonella box for every reptile and amphibian (both copies)
  const isHerpSpec = (s) => s.salmonella || s.group === "reptiles" || s.group === "amphibians";
  function salmBox(s) {
    return isHerpSpec(s) ? `<p class="salm-box"><strong>Salmonella (CDC):</strong> reptiles and amphibians can carry it even when healthy. Not recommended for homes with kids under 5, adults 65+, or anyone with a weakened immune system. Wash hands after touching the animal, its water or its gear.</p>` : "";
  }
  function renderSheet() {
    const s = byId[state.id];
    if (!s) return;
    const base = BASE[s.id] || {};
    const living = (typeof LIVING !== "undefined" && LIVING[s.id]) || {};
    const ask = (STAFF_ASK[s.askSet] || STAFF_ASK[s.kind === "water" ? "water" : "land"]).concat(s.copper ? ["Copper check: no copper in their plant food, medicines or old tank water?"] : [], isHerpSpec(s) ? ["Anyone at home under 5, over 65, or with a weak immune system? (CDC: choose another pet)"] : [], s.ask || []);
    const steps = STAFF_HANDOFF[s.handoff] || STAFF_HANDOFF.water;
    const flags = (s.copper ? ["COPPER-SENSITIVE"] : []).concat(s.flags);
    const region = state.region && STAFF_REGION_NOTES[s.id];
    const qr = `qr/${s.id}.svg`;
    const careUrl = `minipetlab.com/#plan/${s.id}`;
    const meta = metaOf(s.id), due = reviewDue(s.id);

    $("sheet").innerHTML = `
    <article class="sheet staff-copy${$("pStaff").checked ? "" : " skip-print"}" aria-label="Staff copy">
      <header class="sh-head">
        <div>
          <p class="sh-kicker">STAFF COPY · Counter sheet</p>
          <h2>${esc(s.name)}</h2>
          <p class="sh-sci"><em>${esc(s.sci)}</em>${s.other && s.other.length ? ` · also sold as: ${esc(s.other.slice(0, 4).join(", "))}` : ""}</p>
        </div>
        <div class="sh-meta"><span class="lvl">${esc(s.level)}</span><span>${esc(meta.version)} · Facts checked ${esc(meta.factsLabel)}</span>${due ? `<span class="due">⏰ Review due</span>` : ""}</div>
      </header>
      <div class="redflags" role="list" aria-label="Red flags">${flags.map((f, i) => `<span role="listitem" class="rf${i === 0 && s.copper ? " rf-copper" : ""}">⚠ ${esc(f)}</span>`).join("")}</div>
      ${s.tradeNote ? `<p class="trade-note"><strong>Name check:</strong> ${esc(s.tradeNote)}</p>` : ""}
      ${s.legal ? `<p class="trade-note legal"><strong>Rules:</strong> ${esc(s.legal)}</p>` : ""}
      ${salmBox(s)}
      ${region ? `<div class="region-box"><span class="flag-pill">${esc(region.label)}</span> <span class="small-muted">verified ${esc(region.verified || "n/a")}</span>${list(region.notes || [])}<p class="small-muted">Regional notes are non-live staff notes, not real-time stock or an endorsement.</p></div>` : ""}
      <div class="sh-grid">
        <section class="sh-specs"><h3>${isProj(s) ? "Project specs" : "Hard specs"}</h3><table>${specRows(s)}</table></section>
        <section class="sh-fit"><h3>${isProj(s) ? "Good for" : "Fits with"}</h3>${list(s.goodWith)}<h3>Avoid</h3>${list(s.avoid)}<p class="pro setup"><strong>Setup:</strong> ${esc(s.setup)}</p></section>
      </div>
      <div class="sh-grid">
        <section class="sh-ask"><h3>Ask the buyer (out loud)</h3><ul class="ticks">${ask.map((a) => `<li><label><input type="checkbox" /> <span>${esc(a)}</span></label></li>`).join("")}</ul></section>
        <section class="sh-hand"><h3>Handoff steps</h3><ol>${steps.map((x) => `<li>${esc(x)}</li>`).join("")}</ol>
          ${isProj(s) && s.group === "reference" ? `<p class="fill">Explained: ☐ how to read the table ☐ fill-in lines ☐ when to ask a vet · Staff initials <span class="blank s"></span></p>` : isProj(s) && s.group === "biomes" ? `<p class="fill">Explained: ☐ layer order ☐ settling period ☐ animals last · Staff initials <span class="blank s"></span></p>` : isProj(s) ? `<p class="fill">Kit checked: ☐ all parts ☐ safety gear · Staff initials <span class="blank s"></span></p>` : s.kind === "water" ? `<p class="fill">Store water today: pH <span class="blank s"></span>${s.water && s.water.sal ? ` Salinity <span class="blank s"></span>` : ""} Temp <span class="blank s"></span></p>` : `<p class="fill">Kept in store at: <span class="blank s"></span> °C · humidity <span class="blank s"></span></p>`}</section>
      </div>
      ${loopLine(s)}
      <section class="sh-policy"><h3>Store policy <span class="small-muted">(your store's rules always come first)</span></h3>
        <p class="fill">Store name <span class="blank"></span></p>
        <p class="fill">Guarantee / returns <span class="blank"></span></p>
        <p class="fill">${isProj(s) ? "Kit contents / batch" : "Quarantine / treatments done"} <span class="blank"></span></p>
        <p class="fill">Staff initials <span class="blank s"></span> Date <span class="blank s"></span></p>
      </section>
      <p class="sh-sources"><strong>Facts checked ${esc(meta.factsLabel)} (${esc(meta.version)})${typeof VERIFY_IDS !== "undefined" && VERIFY_IDS.has(s.id) ? " · DRAFT SPECS: verify locally" : ""} · Sources:</strong> ${(s.sources || []).map((r) => `<a href="${esc(r.url)}" target="_blank" rel="noopener">${esc(r.label)}</a> <span class="src-host">(${esc(new URL(r.url).hostname.replace(/^www\./, ""))})</span>`).join(" · ") || "being added"}</p>
      <footer class="sh-foot">${esc(meta.version)} · ${esc(meta.factsLabel)} · Scan for the latest · minipetlab.com/staff/?s=${esc(s.id)} · ${isProj(s) ? "Not professional advice" : "Not vet advice"} · CC BY 4.0</footer>
    </article>

    <article class="sheet cust-copy${$("pCust").checked ? "" : " skip-print"}" aria-label="Customer take-home copy">
      <header class="sh-head">
        <div>
          <p class="sh-kicker">TAKE-HOME COPY</p>
          <h2>${isProj(s) ? `${s.group === "reference" ? "Your reference" : "Your project"}: ${esc(s.name)}` : `Your new ${esc(s.name.replace(/ Colony| Group/, ""))}`}</h2>
          <p class="sh-sci"><em>${esc(s.sci)}</em></p>
        </div>
        ${hasNotes() ? `<span class="qr qr-inline" role="img" aria-label="QR code to the free care sheet, with your store's notes">${qrSvg(s)}</span>` : `<img class="qr" src="${qr}" alt="QR code to the free care sheet" width="104" height="104" />`}
      </header>
      <div class="cust-nums">${isProj(s)
        ? (s.rows || []).slice(0, 4).map(([k, v]) => `<div><span>${esc(k)}</span><strong>${esc(v)}</strong></div>`).join("")
        : `<div><span>Grows to</span><strong>${esc(s.adult)}</strong></div>
        <div><span>${esc(s.space.label)}</span><strong>${esc(s.space.imperial)}</strong></div>
        <div><span>Temperature</span><strong>${esc(s.temp)}</strong></div>
        <div><span>Lives</span><strong>${esc(s.life)}</strong></div>`}
      </div>
      <div class="redflags cust-flags">${flags.map((f) => `<span class="rf">⚠ ${esc(f)}</span>`).join("")}</div>
      ${salmBox(s)}
      ${placeBox(s)}
      <div class="sh-grid">
        <section><h3>${isProj(s) ? "Getting started" : "First days at home"}</h3><ol>${steps.slice(1).map((x) => `<li>${esc(x)}</li>`).join("")}</ol></section>
        <section><h3>${esc((living.heads || [])[0] || "Every day")}</h3>${list((living.daily || []).slice(0, 3))}<h3>${esc((living.heads || [])[1] || "Every week")}</h3>${list((living.weekly || []).slice(0, 3))}</section>
      </div>
      <section class="vet-box"><h3>${esc(s.vetHead || "Call an exotic vet if you see")}</h3>${list((living.vet || []).slice(0, 4))}</section>
      <p class="fill">Bought at <span class="blank"></span> on <span class="blank s"></span></p>
      <footer class="sh-foot">${esc(meta.version)} · ${esc(meta.factsLabel)} · Scan for the latest free ${isProj(s) ? (s.group === "reference" ? "reference" : "project") : "care"} sheet: ${esc(careUrl)} · ${isProj(s) ? "General safety guidance" : "Not vet advice"} · CC BY 4.0</footer>
    </article>`;
    $("emptyState").hidden = true;
    $("printBtn").disabled = false;
    document.title = `${s.name} — Staff Counter Sheet — Mini Pet Lab`;
  }

  function open(id, opts) {
    if (!byId[id]) return;
    state.id = id;
    renderSheet();
    const url = new URL(location.href);
    url.searchParams.set("s", id); url.searchParams.delete("species");
    history.replaceState(null, "", url.pathname + url.search);
    if (!(opts && opts.noScroll)) $("sheet").scrollIntoView({ behavior: "smooth", block: "start" });
    results.innerHTML = ""; q.value = "";
  }

  ["pStaff", "pCust"].forEach((id) => $(id).addEventListener("change", () => {
    if (!$("pStaff").checked && !$("pCust").checked) $(id).checked = true;   // always print something
    if (state.id) renderSheet();
  }));
  $("printBtn").addEventListener("click", () => window.print());

  // ---------- theme (shares the family site's setting) ----------
  const themeBtn = $("themeBtn");
  function paintTheme() {
    const dark = document.documentElement.classList.contains("theme-dark");
    themeBtn.textContent = dark ? "Dark" : "Light";
    themeBtn.setAttribute("aria-pressed", String(dark));
    themeBtn.setAttribute("aria-label", dark ? "Dark background on. Switch to light" : "Light background on. Switch to dark");
  }
  themeBtn.addEventListener("click", () => {
    const dark = !document.documentElement.classList.contains("theme-dark");
    document.documentElement.classList.toggle("theme-dark", dark);
    store.set("mpl_theme", dark ? "dark" : "light");
    paintTheme();
  });
  paintTheme();

  // ---------- deep link ----------
  const params = new URLSearchParams(location.search);
  const start = params.get("s") || params.get("species");
  if (start) {
    const hit = byId[start] ? start : (search(start)[0] && search(start)[0].sp && search(start)[0].sp.id);
    if (hit) open(hit, { noScroll: true });
  }

  // Offline: same helper as the family site, so sheets open in back-room dead zones
  if ("serviceWorker" in navigator && location.protocol === "https:") {
    navigator.serviceWorker.register("../sw.js", { scope: "../" }).catch(() => {});
  }
})();
