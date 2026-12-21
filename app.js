// ==========================================================
// MiniPetLab.com — app.js  (vanilla JS, no build step)
// All facts (species, plants, words…) live in data.js, loaded first.
// ==========================================================

// ==========================================
// 3. SMALL HELPERS
// ==========================================
const $ = (id) => document.getElementById(id);

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

// Browser storage can be blocked (private mode, strict settings) — never let that break the page.
const store = {
  get(key) { try { return localStorage.getItem(key); } catch (e) { return null; } },
  set(key, val) { try { localStorage.setItem(key, val); } catch (e) { /* ignore */ } }
};


// ==========================================
// 3b. CANADA / USA (prices & units). Base data is in Canadian dollars.
// ==========================================
const CAD_TO_USD = 0.73;          // update this one number if the exchange rate moves
let region = store.get("mpl_region") === "us" ? "us" : "ca";
const isUS = () => region === "us";
const cur = () => (isUS() ? "USD" : "CAD");
const money = (cad) => (isUS() ? Math.max(5, Math.round((cad * CAD_TO_USD) / 5) * 5) : cad);
const cToF = (c) => Math.round((c * 9) / 5 + 32);

// Converts "$15 CAD"-style prices and °C temperatures inside care text
function localize(text) {
  let t = text.replace(/\$(\d+)(?:–\$(\d+))?(\+)? CAD/g, (m, a, b, plus) =>
    `$${money(+a)}${b ? `–$${money(+b)}` : ""}${plus || ""} ${cur()}`);
  if (isUS()) {
    t = t.replace(/(\d+(?:\.\d+)?)(?:–(\d+(?:\.\d+)?))?°C/g, (m, a, b) =>
      `${cToF(+a)}${b ? `–${cToF(+b)}` : ""}°F / ${m}`);
  }
  return t;
}

// Pill-button groups (quiz + calculator). Calls onPick(value) when a pill is chosen.
function wirePillRow(row, onPick) {
  row.querySelectorAll(".pill-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      row.querySelectorAll(".pill-btn").forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-pressed", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-pressed", "true");
      onPick(btn.dataset.value);
    });
  });
}

// ==========================================
// 4. ACCESSIBILITY PANEL (Calm Mode + text size, contrast, font, spacing, links, reading guide)
//    Everything is saved on this device only.
// ==========================================
const a11yBtn = $("a11yBtn");
const a11yPanel = $("a11yPanel");
const A11Y_SWITCHES = ["contrast", "font", "spacing", "links", "guide"];
let a11y = { size: 0 };
try { a11y = Object.assign({ size: 0 }, JSON.parse(store.get("mpl_a11y") || "{}")); } catch (e) { a11y = { size: 0 }; }

function applyCalmMode(isCalm) {
  document.body.classList.toggle("calm-mode", isCalm);
  store.set("mpl_calm_mode", isCalm ? "1" : "0");
  const sw = a11yPanel.querySelector('[data-a11y="calm"]');
  if (sw) sw.setAttribute("aria-checked", String(isCalm));
  updateA11yBadge();
}
function applyA11y() {
  const root = document.documentElement;
  root.classList.remove("a11y-size-1", "a11y-size-2");
  if (a11y.size) root.classList.add(`a11y-size-${a11y.size}`);
  A11Y_SWITCHES.forEach((k) => {
    document.body.classList.toggle(`a11y-${k}`, !!a11y[k]);
    a11yPanel.querySelector(`[data-a11y="${k}"]`).setAttribute("aria-checked", String(!!a11y[k]));
  });
  a11yPanel.querySelectorAll("[data-size]").forEach((b) => b.setAttribute("aria-pressed", String(Number(b.dataset.size) === a11y.size)));
  if (!a11y.guide) $("readGuide").hidden = true;
  store.set("mpl_a11y", JSON.stringify(a11y));
  applyTheme();
  updateA11yBadge();
}
// Dark background is the default look. High contrast always wins (pure black on white) for low-vision visitors.
function applyTheme() {
  const wantDark = store.get("mpl_theme") !== "light";
  const dark = wantDark && !a11y.contrast;
  document.documentElement.classList.toggle("theme-dark", dark);
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = dark ? "#121614" : "#F9FAF7";
  const sw = a11yPanel.querySelector("[data-theme-switch]");
  sw.setAttribute("aria-checked", String(wantDark));
  sw.classList.toggle("is-overridden", !!a11y.contrast);
}
a11yPanel.querySelector("[data-theme-switch]").addEventListener("click", () => {
  store.set("mpl_theme", store.get("mpl_theme") === "light" ? "dark" : "light");
  if (a11y.contrast && store.get("mpl_theme") === "dark") { a11y.contrast = false; applyA11y(); } else applyTheme();
});
function updateA11yBadge() {
  const on = document.body.classList.contains("calm-mode") || a11y.size > 0 || A11Y_SWITCHES.some((k) => a11y[k]);
  a11yBtn.classList.toggle("is-active", on);
  a11yBtn.querySelector(".a11y-sr").textContent = on ? " (some options on)" : "";
}
function openA11y(open) {
  a11yPanel.hidden = !open;
  a11yBtn.setAttribute("aria-expanded", String(open));
  if (open) a11yPanel.querySelector(".a11y-row").focus({ preventScroll: true });
}
a11yBtn.addEventListener("click", (e) => { e.stopPropagation(); openA11y(a11yPanel.hidden); });
a11yPanel.querySelector(".a11y-close").addEventListener("click", () => { openA11y(false); a11yBtn.focus(); });
document.addEventListener("click", (e) => { if (!a11yPanel.hidden && !e.target.closest(".a11y-wrap")) openA11y(false); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !a11yPanel.hidden) { openA11y(false); a11yBtn.focus(); } });
a11yPanel.querySelectorAll("[data-a11y]").forEach((row) => row.addEventListener("click", () => {
  const k = row.dataset.a11y;
  if (k === "calm") applyCalmMode(!document.body.classList.contains("calm-mode"));
  else { a11y[k] = !a11y[k]; applyA11y(); }
}));
a11yPanel.querySelectorAll("[data-size]").forEach((b) => b.addEventListener("click", () => { a11y.size = Number(b.dataset.size); applyA11y(); }));
a11yPanel.querySelector(".a11y-reset").addEventListener("click", () => {
  a11y = { size: 0 };
  store.set("mpl_theme", "dark");
  applyA11y();
  applyCalmMode(false);
});
// Reading guide: a soft band that follows the pointer or finger
function moveGuide(y) {
  if (!a11y.guide) return;
  const g = $("readGuide");
  g.hidden = false;
  g.style.top = `${Math.round(y - g.offsetHeight / 2)}px`;
}
window.addEventListener("pointermove", (e) => moveGuide(e.clientY), { passive: true });
window.addEventListener("touchmove", (e) => { if (e.touches[0]) moveGuide(e.touches[0].clientY); }, { passive: true });

applyA11y();
applyCalmMode(store.get("mpl_calm_mode") === "1");

// ==========================================
// 5. MATCH QUIZ LOGIC
// ==========================================
const quizState = { vibe: "any", time: "low", space: "any", handling: "watch", food: "nobugs", awake: "any", life: "any" };
const TIME_RANK = { low: 0, med: 1, high: 2 };
const TIME_SHORT = { low: "under 30 min/wk", med: "1–2 hrs/wk", high: "3+ hrs/wk" };
const VIBE_TXT = { water: "underwater garden", jungle: "mini jungle", desert: "warm desert", tiny: "tiny weird movers" };
const GOOD_SCORE = 5;          // matches below this are "not a great fit" and stay hidden
let family = new Set();
const BUG_PETS = new Set(["isopods", "curlyhair", "jumper", "millipede"]);   // the pet itself is a bug

document.querySelectorAll(".pill-row[data-question]").forEach((row) => {
  wirePillRow(row, (val) => { quizState[row.dataset.question] = val; });
});

const isHerp = (sp) => sp.category === "Reptile" || sp.category === "Amphibian";
const traitsOf = (sp) => TRAITS[sp.id] || { awake: "both", life: [5, 10], heads: "" };
const lifeTxt = (sp) => { const [a, b] = traitsOf(sp).life; return `${a}–${b} yrs`; };

function scoreSpecies(sp) {
  const t = traitsOf(sp);
  let score = 0;
  // Hard filters from the Family check (health agencies' advice + heat)
  if (family.has("under5") && isHerp(sp)) return -100;
  if (family.has("risk") && (isHerp(sp) || sp.food === "mice")) return -100;
  if (family.has("noac") && t.heat === "hide") return -100;
  if (family.has("zerobug") && (sp.food === "bugs" || BUG_PETS.has(sp.id))) return -100;
  if (quizState.space !== "any" && t.space > +quizState.space) return -100;   // won't fit the furniture
  if (quizState.space !== "any") score += 1;
  // Look & feel
  if (quizState.vibe === "any" || sp.vibe === quizState.vibe) score += 3;
  else score -= 1;   // picked a look this pet doesn't have
  // Time: fits if the pet needs the same or less time than you have
  const gap = TIME_RANK[sp.time] - TIME_RANK[quizState.time];
  if (gap <= 0) score += 2;
  if (gap === 1) score -= 2;
  if (gap >= 2) score -= 5;
  // Handling
  if (sp.handling === quizState.handling) score += 2;
  // Food comfort ("Ew" filter): never suggest food the family said no to
  if (quizState.food === "nobugs" && sp.food !== "nobugs") score -= 6;
  if (quizState.food === "bugs" && sp.food === "mice") score -= 6;
  if (quizState.food === sp.food) score += 2;
  // Awake time
  if (quizState.awake === "day") score += { day: 2, both: 1, dusk: -1, night: -3 }[t.awake];
  if (quizState.awake === "night") score += { night: 2, dusk: 2, both: 1, day: 0 }[t.awake];
  // Commitment length (uses the longest normal lifespan)
  const maxLife = t.life[1];
  if (quizState.life === "short") score += maxLife <= 5 ? 2 : maxLife <= 10 ? -2 : -5;
  if (quizState.life === "mid") score += maxLife > 15 ? -3 : maxLife < 5 ? 1 : 2;
  if (quizState.life === "long") score += maxLife >= 15 ? 2 : 0;
  // Family check: softer penalties
  if (family.has("noac") && t.heat === "flag") score -= 3;
  if (family.has("travel")) score -= (t.travel === "hard" || sp.time === "high") ? 3 : sp.time === "med" ? 1 : 0;
  if (family.has("moving")) {
    if (t.big) score -= 3;
    if (maxLife >= 25) score -= 2;
    if (/20 gal|30 gal/.test((EXTRAS[sp.id] || {}).home || "") && sp.vibe === "water") score -= 1;   // heavy water tanks
  }
  // Allergy filter (from the checkboxes under question 8)
  if (allergies.has("insects") && sp.food === "bugs") score -= 6;
  if (allergies.has("dust") && DUSTY.has(sp.id)) score -= 1.5;
  if (allergies.has("shellfish") && sp.id === "shrimp") score -= 6;
  // Gentle nudge toward the easiest pets for first-timers
  if (sp.difficulty === "Kid-Easy") score += 0.5;
  if (sp.difficulty === "Intermediate") score -= 0.5;
  if (sp.difficulty === "Advanced") score -= 1.5;
  return score;
}

// 2–3 short reasons that came straight from the family's answers
function whyTags(sp) {
  const t = traitsOf(sp), tags = [];
  if (quizState.vibe !== "any" && sp.vibe === quizState.vibe) tags.push(VIBE_TXT[sp.vibe]);
  if (quizState.space !== "any") tags.push({ 1: "fits a desk corner", 2: "fits a dresser", 4: "fits your stand" }[quizState.space]);
  if (quizState.food === sp.food) tags.push({ nobugs: "no live bugs", bugs: "eats bugs & worms", mice: "frozen mice OK" }[sp.food]);
  if (TIME_RANK[sp.time] <= TIME_RANK[quizState.time]) tags.push(TIME_SHORT[sp.time]);
  if (quizState.awake === "day" && (t.awake === "day" || t.awake === "both")) tags.push("awake in daytime");
  if (quizState.awake === "night" && t.awake !== "day") tags.push("active evenings");
  if (quizState.life !== "any" && scoreLifeFits(t.life[1])) tags.push(`lives ${lifeTxt(sp)}`);
  if (sp.handling === quizState.handling) tags.push(sp.handling === "hold" ? "gentle handling OK" : "watch-only");
  if ((family.has("under5") || family.has("risk")) && !isHerp(sp)) tags.push("OK for your household");
  if (tags.length < 2) tags.push(sp.difficulty.toLowerCase());
  return tags.slice(0, 3);
}
function scoreLifeFits(maxLife) {
  return (quizState.life === "short" && maxLife <= 5) || (quizState.life === "mid" && maxLife <= 15) || (quizState.life === "long" && maxLife >= 15);
}
// One honest line: the most relevant worry for THIS family first
function headsUp(sp) {
  const t = traitsOf(sp);
  if (family.has("noac") && t.heat === "flag") return "Heat-sensitive: a room above 27°C can be deadly—plan a cool spot or a fan.";
  if (quizState.awake === "day" && (t.awake === "night" || t.awake === "dusk")) return "Mostly active at night—you'll see it less in the daytime.";
  if ((quizState.life === "short" || quizState.life === "mid") && !scoreLifeFits(t.life[1])) return `Lives ${lifeTxt(sp)}—longer than you planned.`;
  if (family.has("travel") && (t.travel === "hard" || sp.time !== "low")) return "Needs regular care—line up a sitter before trips.";
  if (family.has("moving") && t.big) return "Big 4×2×2 ft enclosure—hard to move.";
  return t.heads;
}

function renderQuizMatches() {
  const ranked = SPECIES_DATA.map((sp) => ({ sp, score: scoreSpecies(sp) })).sort((a, b) => b.score - a.score);
  const top = ranked.filter((r) => r.score >= GOOD_SCORE).slice(0, 3);
  quizRun = true;
  const container = $("quizResults"), fb = $("quizFallback");
  if (!top.length) {
    fb.innerHTML = `<strong>No great match right now, and that's OK.</strong> ${family.has("zerobug") ? "Try a living moss jar first—" : "Try a plant terrarium or isopods first—"}low-cost, low-risk and a great way to learn.
      <span class="fb-links">${family.has("zerobug") ? "" : `<button type="button" class="link-btn" data-pick="isopods">See the isopod store list →</button>`}<button type="button" class="link-btn" data-jar="1">Make a $0 Forager Window Jar →</button></span>`;
  } else if (top.length < 3) {
    fb.innerHTML = `Only ${top.length} strong match${top.length > 1 ? "es" : ""} for your answers—the rest weren't a good fit, so we left them out.`;
  }
  fb.classList.toggle("hidden", top.length === 3);
  container.innerHTML = top
    .map(({ sp }, i) => {
      const [min, max] = sp.prices.simple;
      const ex = EXTRAS[sp.id] || {}, t = traitsOf(sp);
      return `
        <div class="match-card">
          <span class="match-rank">#${i + 1}</span>
          <div>
            <span class="door-tag tag-green">${escapeHtml(sp.category)}</span>
            <span class="door-tag ${sp.difficulty === "Advanced" ? "tag-red" : "tag-orange"}">${escapeHtml(sp.difficulty)}</span>
          </div>
          <h3>${escapeHtml(sp.name)}</h3>
          <p class="match-meta"><em>${escapeHtml(sp.sci)}</em></p>
          <ul class="why-tags" aria-label="Why this match">${whyTags(sp).map((w) => `<li>✓ ${escapeHtml(w)}</li>`).join("")}</ul>
          ${ex.supervise ? `<span class="door-tag tag-lav">Adult supervision</span>` : ""}
          ${sp.legalNote ? `<p class="legal-note"><strong>⚠ Check the law:</strong> ${escapeHtml(sp.legalNote)}</p>` : ""}
          ${allergyNotes(sp).map((n) => `<p class="match-allergy">${escapeHtml(n)}</p>`).join("")}
          <p class="match-facts">Lives ${escapeHtml(lifespanOf(sp))} · ${AWAKE_TXT[t.awake]} · ${FOOD_LABEL[sp.food]} · Home: ${escapeHtml(localize(ex.home || ""))}</p>
          ${headsUp(sp) ? `<p class="heads-up"><strong>Heads up:</strong> ${escapeHtml(headsUp(sp))}</p>` : ""}
          ${ecoHtml(sp, true)}
          <p class="match-meta">Est. Starter Setup: <strong>$${money(min)}–$${money(max)} ${cur()}</strong></p>
          <button type="button" class="btn btn-green select-match-btn" data-id="${sp.id}">Build Store List →</button>
        </div>`;
    })
    .join("");
  $("quizAfter").classList.toggle("hidden", top.length < 2);
  $("compareTopBtn").dataset.ids = top.map((r) => r.sp.id).join(",");

  container.querySelectorAll(".select-match-btn").forEach((btn) => btn.addEventListener("click", () => openStoreList(btn.dataset.id)));
  fb.querySelectorAll("[data-pick]").forEach((btn) => btn.addEventListener("click", () => openStoreList(btn.dataset.pick)));
  fb.querySelectorAll("[data-jar]").forEach((btn) => btn.addEventListener("click", openJar));
}
function openJar() {
  const jar = $("foragerJar");
  jar.open = true;
  jar.scrollIntoView({ behavior: prefersCalm() ? "auto" : "smooth", block: "start" });
  jar.querySelector("summary").focus({ preventScroll: true });
}
function openStoreList(id) {
  speciesSelect.value = id;
  renderCareSheet();
  go("plan");
}

function prefersCalm() {
  return document.body.classList.contains("calm-mode") ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}


// Icons used on safety lines, dictionary cards and the quiz allergy filter
const SAFETY_ICONS = { "Wash hands": "icon-hygiene", "Power safety": "icon-driploop", "Goodbye plan": "icon-rehome" };
const WORD_ICONS = {
  "Salmonella": "icon-hygiene", "Drip Loop": "icon-driploop", "GFCI Outlet": "icon-driploop", "Quarantine": "icon-quarantine",
  "Bioactive": "icon-bioactive", "Clean-Up Crew (CUC)": "icon-bioactive", "Drainage Layer (LECA)": "icon-bioactive", "Springtails": "icon-bioactive"
};
let allergies = new Set();
const DUSTY = new Set(["bearded", "leopard", "blueskink", "curlyhair"]);   // dry or loose substrates
function allergyNotes(sp) {
  const out = [];
  if (allergies.has("insects") && sp.food === "bugs") out.push("Allergy note: eats live insects—cricket/roach dust can trigger asthma.");
  if (allergies.has("dust") && DUSTY.has(sp.id)) out.push("Allergy note: dry bedding can be dusty—dampen it lightly or use paper towel.");
  return out;
}
let quizRun = false;   // results stay hidden until the family taps the button
$("runQuizBtn").addEventListener("click", () => {
  allergies = new Set(Array.from(document.querySelectorAll(".allergy-row input:checked")).map((c) => c.value));
  family = new Set(Array.from(document.querySelectorAll(".family-row input:checked")).map((c) => c.value));
  const notes = [];
  if (family.has("under5") || family.has("risk")) notes.push("Reptiles and amphibians are left out—health agencies don't recommend them in homes with kids under 5, adults 65+, pregnant people or anyone with a weakened immune system.");
  if (family.has("noac")) notes.push("Axolotls are left out, and heat-sensitive pets are ranked lower.");
  if (family.has("travel")) notes.push("Pets that need daily care are ranked lower.");
  if (family.has("moving")) notes.push("Big enclosures, heavy water tanks and very long-lived pets are ranked lower. No-pet lease? Try the $0 Forager Window Jar below.");
  if (family.has("zerobug")) notes.push("Zero-Bug: insect-eaters and bug pets are left out. Pick the Simple setup—Bioactive tanks use springtails and isopods.");
  if (quizState.space !== "any") notes.push(`Only pets that fit a ${{ 1: "desk corner", 2: "dresser or nightstand", 4: "dedicated stand" }[quizState.space]} are shown.`);
  if (allergies.has("hay") || allergies.has("dander")) notes.push("Good news: none of our pets have fur or eat hay, so every match is dander- and hay-free—except the tarantula, which can flick itchy hairs.");
  if (allergies.has("insects")) notes.push("Bug-eating pets are pushed down the list—cricket frass and dust can trigger asthma. Springtail-only plant setups are a gentle option.");
  if (allergies.has("shellfish")) notes.push("Shellfish: shrimp are ranked lower, and skip fish flakes made from shrimp or krill—use pellets or gel food.");
  if (allergies.has("latex")) notes.push("Latex: skip Ficus plants in tanks and terrariums—their sap is related to latex.");
  if (allergies.has("dust")) notes.push("Pets with dry, dusty bedding are ranked lower.");
  $("allergyNote").innerHTML = notes.map(escapeHtml).join(" ").replace("$0 Forager Window Jar below.", `<button type="button" class="link-btn" id="noteJar">$0 Forager Window Jar</button> below.`);
  if ($("noteJar")) $("noteJar").addEventListener("click", openJar);
  $("allergyNote").classList.toggle("hidden", !notes.length);
  renderQuizMatches();
  $("allergyNote").scrollIntoView({ behavior: prefersCalm() ? "auto" : "smooth", block: "start" });
});

// ---------- Compare 2–3 species ----------
const CMP = [$("cmp1"), $("cmp2"), $("cmp3")];
function fillCompareSelects() {
  CMP.forEach((sel, i) => {
    sel.innerHTML = (i === 2 ? `<option value="">— none —</option>` : "") + CATEGORY_ORDER.map((cat) => {
      const list = SPECIES_DATA.filter((sp) => sp.category === cat);
      return list.length ? `<optgroup label="${cat}">${list.map((sp) => `<option value="${sp.id}">${escapeHtml(sp.name)}</option>`).join("")}</optgroup>` : "";
    }).join("");
  });
  CMP[0].value = "betta"; CMP[1].value = "leopard"; CMP[2].value = "";
}
function renderCompare() {
  const picks = CMP.map((s) => SPECIES_DATA.find((sp) => sp.id === s.value)).filter(Boolean);
  const rows = [
    ["Lifespan", (sp) => lifespanOf(sp)],
    ["Min. home", (sp) => localize((EXTRAS[sp.id] || {}).home || "")],
    ["Space needed", (sp) => SPACE_TXT[traitsOf(sp).space]],
    ["Setup cost", (sp) => `$${money(sp.prices.simple[0])}–$${money(sp.prices.simple[1])} ${cur()}`],
    ["Monthly cost", (sp) => `$${money(sp.prices.monthly[0])}–$${money(sp.prices.monthly[1])}`],
    ["Awake time", (sp) => AWAKE_TXT[traitsOf(sp).awake]],
    ["Care level", (sp) => `${sp.difficulty} · ${TIME_SHORT[sp.time]}`],
    ["Key watch-out", (sp) => traitsOf(sp).heads + (sp.legalNote ? " ⚠ Check local laws." : "")]
  ];
  const cols = `style="--cols:${picks.length}"`;
  $("compareTable").innerHTML =
    `<div class="cmp-row cmp-head" ${cols}>${picks.map((sp) => `<div><strong>${escapeHtml(sp.name)}</strong></div>`).join("")}</div>` +
    rows.map(([label, fn]) => `<div class="cmp-label">${label}</div><div class="cmp-row" ${cols}>${picks.map((sp) => `<div>${escapeHtml(fn(sp))}</div>`).join("")}</div>`).join("");
}
CMP.forEach((s) => s.addEventListener("change", renderCompare));
$("compareTopBtn").addEventListener("click", () => {
  const ids = ($("compareTopBtn").dataset.ids || "").split(",").filter(Boolean);
  CMP.forEach((s, i) => { s.value = ids[i] || ""; });
  renderCompare();
  $("compareBox").scrollIntoView({ behavior: prefersCalm() ? "auto" : "smooth", block: "start" });
});
$("thinkTwiceList").innerHTML = THINK_TWICE.map((t) => `<div class="think-item"><h4>${escapeHtml(t.name)}</h4><p>${escapeHtml(t.why)}</p></div>`).join("");



function lifespanOf(sp) {
  const last = sp.timeline[sp.timeline.length - 1].stage;
  const m = last.match(/\(([^)]*yrs?)\)/);
  return m ? m[1].replace(/^Females /, "up to ").replace(/\+?$/, (x) => x) : "for years as a colony";
}

// Family safety lines on every store list (hygiene, power, supervision, never release)
function safetyLines(sp, ex) {
  const lines = [];
  const herp = sp.category === "Reptile" || sp.category === "Amphibian";
  lines.push(["Wash hands", herp
    ? "Wash hands with soap after touching the pet, its tank, water, food or supplies. Health agencies don't recommend reptiles or amphibians in homes with kids under 5, adults 65+, pregnant people, or anyone with a weakened immune system. Supervise older kids and never kiss pets (Salmonella risk)."
    : "Wash hands with soap after hands go in the tank or touch the pet. Supervise young kids."]);
  if (sp.food === "mice") lines.push(["Frozen mice", "Thaw feeder mice away from kitchen counters and wash hands after. Kids under 5, adults 65+, pregnant people and anyone with a weakened immune system shouldn't handle them."]);
  if (sp.vibe === "water") lines.push(["Power safety", "Unplug the heater and filter before hands go in the water. Let every cord dip below the outlet (a drip loop) and use a GFCI outlet or power bar."]);
  if (sp.category === "Reptile") lines.push(["Heat safety", "Heat lamps sit on metal mesh on a thermostat, away from curtains and out of kids' reach."]);
  if (ex.supervise) lines.push(["Adult supervision", "Watch-only pet: it can flick itchy hairs and may bite if handled. Keep the lid locked."]);
  if (sp.legalNote) lines.push(["Check the law", sp.legalNote]);
  lines.push(["Goodbye plan", "Never release pets or plants outdoors. If you can't keep it, rehome it or ask a local shop or club for help."]);
  return lines;
}

// Tappable dictionary words inside store lists (first match of each word per line)
const TERM_LINKS = [
  ["T5 HO", "T5 HO (UVB Tube)"], ["UVB", "UVB Light"], ["thermostat", "Thermostat (Dimming / Proportional)"],
  ["hang-on-back", "HOB Filter"], ["bioactive", "Bioactive"], ["LECA", "Drainage Layer (LECA)"],
  ["springtails", "Springtails"], ["heat-projector", "Heat Projector (DHP)"], ["substrate", "Substrate"],
  ["basking", "Basking Spot"], ["humid hide", "Humidity Gradient"], ["good bacteria", "Cycling a Tank"],
  ["chlorine", "Dechlorinator (Water Conditioner)"], ["quarantine", "Quarantine"], ["molt", "Molting"],
  ["regurgitation", "Regurgitation"], ["captive-bred", "Captive-Bred (CB)"], ["dusted", "Dusting"],
  ["drip loop", "Drip Loop"], ["GFCI", "GFCI Outlet"], ["Salmonella", "Salmonella"], ["sling", "Sling"]
].sort((a, b) => b[0].length - a[0].length);
const termIndex = new Map(TERM_LINKS.map(([k, t]) => [k.toLowerCase(), t]));
const termRe = new RegExp("\\b(" + TERM_LINKS.map(([k]) => k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|") + ")\\b", "gi");
function linkTerms(escaped) {
  const seen = new Set();
  return escaped.replace(termRe, (m) => {
    const term = termIndex.get(m.toLowerCase());
    if (!term || seen.has(term)) return m;
    seen.add(term);
    return `<button type="button" class="term" data-term="${escapeHtml(term)}">${m}</button>`;
  });
}

// ==========================================
// 6. 3-CLICK CARE SHEET & PRICE BUILDER
// ==========================================
const speciesSelect = $("speciesSelect");
const ageSelect = $("ageSelect");
const styleSelect = $("styleSelect");
const shortcutToggle = $("shortcutToggle");

// Group the dropdown by category so 16+ species stay easy to scan on a phone
const CATEGORY_ORDER = ["Aquatic", "Amphibian", "Reptile", "Invertebrate"];
CATEGORY_ORDER.forEach((cat) => {
  const list = SPECIES_DATA.filter((sp) => sp.category === cat);
  if (!list.length) return;
  const group = document.createElement("optgroup");
  group.label = cat === "Invertebrate" ? "Invertebrates" : cat === "Aquatic" ? "Aquatic (Fish & Shrimp)" : cat + "s";
  list.forEach((sp) => {
    const opt = document.createElement("option");
    opt.value = sp.id;
    opt.textContent = sp.name;
    group.appendChild(opt);
  });
  speciesSelect.appendChild(group);
});

const listHtml = (items) => items.map((i) => `<li>${linkTerms(escapeHtml(localize(i)))}</li>`).join("");

function renderCareSheet() {
  const sp = SPECIES_DATA.find((item) => item.id === speciesSelect.value) || SPECIES_DATA[0];
  const isBio = styleSelect.value === "bioactive";
  const isJuv = ageSelect.value === "juvenile";
  const addShortcuts = shortcutToggle.checked;

  $("sheetCategory").textContent = sp.category;
  $("sheetDifficulty").textContent = sp.difficulty;
  $("sheetDifficulty").className = `door-tag ${sp.difficulty === "Advanced" ? "tag-red" : "tag-orange"}`;
  $("sheetLegal").classList.toggle("hidden", !sp.legalNote);
  $("sheetLegal").textContent = sp.legalTag || "⚠ Banned in some areas";
  $("sheetTitle").textContent = `${sp.name} — ${isJuv ? "Juvenile" : "Adult"} (${isBio ? "Bioactive" : "Simple"})`;
  $("sheetSci").textContent = `Scientific Name: ${sp.sci}`;

  $("bylawBox").classList.toggle("hidden", !sp.bylawFlag);

  const ex = EXTRAS[sp.id] || {};
  $("safetyBox").innerHTML = `<h4>Family Safety</h4><ul>${
    safetyLines(sp, ex).map(([k, v]) => SAFETY_ICONS[k]
      ? `<li class="with-ic"><img src="images/${SAFETY_ICONS[k]}.png" alt="" width="40" height="40" /><span><strong>${escapeHtml(k)}:</strong> ${linkTerms(escapeHtml(v))}</span></li>`
      : `<li><strong>${escapeHtml(k)}:</strong> ${linkTerms(escapeHtml(v))}</li>`).join("")
  }</ul>`;
  $("growNote").textContent = ex.grow ? `Grows up: ${localize(ex.grow)}` : "";
  $("growNote").classList.toggle("hidden", !ex.grow);

  $("timelineSteps").innerHTML = sp.timeline
    .map((t) => `<div class="timeline-step"><strong>${escapeHtml(t.stage)}</strong>${linkTerms(escapeHtml(localize(t.text)))}</div>`)
    .join("");

  const ageNoteEl = $("ageNote");
  const ageText = sp.ageNote ? sp.ageNote[isJuv ? "juvenile" : "adult"] : "";
  ageNoteEl.textContent = ageText ? `${isJuv ? "Baby / Juvenile" : "Adult"} tip: ${localize(ageText)}` : "";
  ageNoteEl.classList.toggle("hidden", !ageText);

  $("waitReminder").textContent = sp.vibe === "water"
    ? `${localize(sp.waitNote)} Tip: ask the store for bottled starter bacteria, or a used filter sponge from one of their healthy tanks, to speed this up!`
    : localize(sp.waitNote);
  $("trip1List").innerHTML = listHtml(isBio ? sp.trip1Bioactive : sp.trip1Simple);
  $("trip2List").innerHTML = listHtml(sp.trip2);
  $("trapsList").innerHTML = listHtml(sp.traps);

  $("shortcutBox").classList.toggle("hidden", !addShortcuts);
  $("shortcutList").innerHTML = listHtml(sp.shortcuts);

  const base = isBio ? sp.prices.bioactive : sp.prices.simple;
  const minSetup = base[0] + (addShortcuts ? sp.prices.shortcutAdd[0] : 0);
  const maxSetup = base[1] + (addShortcuts ? sp.prices.shortcutAdd[1] : 0);

  $("priceSetup").textContent = `$${money(minSetup)} – $${money(maxSetup)} ${cur()}`;
  $("priceAnimal").textContent = `$${money(sp.prices.animal[0])} – $${money(sp.prices.animal[1])} ${cur()}`;
  $("priceMonthly").textContent = `$${money(sp.prices.monthly[0])} – $${money(sp.prices.monthly[1])} / mo`;
  const t = traitsOf(sp);
  const yrs = t.colony ? [5, 5] : t.life;
  const lifeLo = minSetup + sp.prices.animal[0] + sp.prices.monthly[0] * 12 * yrs[0];
  const lifeHi = maxSetup + sp.prices.animal[1] + sp.prices.monthly[1] * 12 * yrs[1];
  $("priceLifeLabel").textContent = t.colony ? "Over 5 years (about)" : `Over its life (${yrs[0]}–${yrs[1]} yrs)`;
  $("priceLife").textContent = `${bigMoney(lifeLo)} – ${bigMoney(lifeHi)}`;
  $("priceNote").innerHTML = escapeHtml((isUS() ? "Approx. US dollar estimates (converted from Canadian prices). " : "Approx. Canadian dollar estimates. ") +
    `Monthly and lifetime costs don't include vet visits—keep a small emergency vet fund (an exotic-vet exam often starts around $${money(100)} ${cur()}).`) +
    `<span class="no-print"> Verify shelf prices in-store. Care facts last checked: ${REVIEWED}.</span>`;
  renderLiving(sp);
}

const bigMoney = (cad) => "$" + (Math.round(money(cad) / 50) * 50).toLocaleString("en-US");

// ---------- Living With It: fridge chart, vet signs, vacation, feeders, outages ----------
const SNAKES = new Set(["cornsnake", "ballpython", "garter"]);
function petGroup(sp) { return isHerp(sp) ? "herp" : sp.vibe === "water" ? "water" : "bug"; }
function renderLiving(sp) {
  const L = LIVING[sp.id];
  $("livingBox").hidden = !L;
  if (!L) return;
  const li = (arr) => arr.map((x) => `<li>${escapeHtml(localize(x))}</li>`).join("");
  $("livingName").textContent = sp.name;
  let jobs = KID_JOBS[petGroup(sp)];
  if (sp.id === "curlyhair") jobs = jobs.map(([a, j]) => [a, j.replace("spot the critters with a flashlight, drop in a veggie slice", "watch it with a flashlight—no touching")]).concat([["Every age", "Tarantulas are watch-only. Adults do feeding and rehousing."]]);
  $("fridgeChart").innerHTML = `
    <div class="fc-head"><strong>${escapeHtml(sp.name)} — Fridge Chart</strong><span>minipetlab.com</span></div>
    <div class="fc-cols">
      <div class="fc-col"><h4>Daily</h4><ul class="fc-check">${li(L.daily)}</ul></div>
      <div class="fc-col"><h4>Weekly</h4><ul class="fc-check">${li(L.weekly)}</ul></div>
      <div class="fc-col"><h4>Monthly</h4><ul class="fc-check">${li(L.monthly)}</ul></div>
    </div>
    <h4 class="fc-sub">Kid jobs by age</h4>
    <table class="fc-jobs"><tbody>${jobs.map(([a, j]) => `<tr><th scope="row">${escapeHtml(a)}</th><td>${escapeHtml(j)}</td></tr>`).join("")}</tbody></table>
    <div class="fc-cols fc-two">
      <div class="fc-col fc-vet"><h4>${escapeHtml(L.vetTitle || "See an exotic vet if you notice")}</h4><ul>${li(L.vet)}</ul>${sp.vibe === "water" && !L.vetTitle ? `<p class="fc-tip">Test the water first—most fish problems start there.</p>` : ""}</div>
      <div class="fc-col fc-away"><h4>Vacation plan</h4><p>${escapeHtml(localize(L.away))}</p><p class="fc-sitter-h"><strong>Sitter only needs to:</strong></p><ul>${li(L.sitter)}</ul></div>
    </div>
    <p class="fc-foot">Care facts last checked: ${REVIEWED} · General guidance, not vet advice.</p>`;
  $("snakeLadder").hidden = !SNAKES.has(sp.id);
  $("ecoBox").innerHTML = ecoHtml(sp, false);
  const g48 = SNAKES.has(sp.id) ? "snake" : sp.vibe === "water" ? "water" : isHerp(sp) ? "herp" : "bug";
  $("first48List").innerHTML = FIRST48[g48].map((x) => `<li>${escapeHtml(x)}</li>`).join("");
  const gBM = sp.vibe === "water" ? "water" : isHerp(sp) ? "herp" : "bug";
  const BM_NAME = { water: "Aquatics", herp: "Reptiles & amphibians", bug: "Bioactive, moss jars & inverts" };
  $("bmMine").innerHTML = `<strong>For your ${escapeHtml(sp.name)}:</strong> ${escapeHtml(BARE_MIN[gBM])}`;
  $("bmAll").innerHTML = ["water", "herp", "bug"].filter((g) => g !== gBM).map((g) => `<li><strong>${BM_NAME[g]}:</strong> ${escapeHtml(BARE_MIN[g])}</li>`).join("") + `<li><strong>Heads up:</strong> ${escapeHtml(BARE_MIN.care)}</li>`;
  const eatsBugs = sp.food === "bugs" && !["axolotl", "adf"].includes(sp.id);
  $("feederBox").hidden = !eatsBugs;
  $("feederList").innerHTML = FEEDER_CARE.map(([h, p]) => `<div class="think-item"><h4>${escapeHtml(h)}</h4><p>${escapeHtml(localize(p))}</p></div>`).join("");
  const out = [];
  if (sp.vibe === "water") out.push(["Power outage", OUTAGE.water]);
  if (sp.category === "Reptile") out.push(["Power outage", OUTAGE.reptile]);
  if (sp.category === "Amphibian") out.push([sp.vibe === "water" ? "Outage: frogs & axolotls" : "Power outage", OUTAGE.amphibian]);
  if (sp.category === "Invertebrate") out.push(["Power outage", OUTAGE.bug]);
  out.push(["Very cold house", OUTAGE.cold]);
  out.push(["Outage go-bag", "Pack before winter: " + GOBAG.join(" · ") + ". Never let a heat pack touch an animal, and leave air holes."]);
  const t = traitsOf(sp);
  if (sp.id === "axolotl") out.push(["Summer", SEASONS.axolotl]);
  else if (sp.vibe === "water" || t.heat) out.push(["Summer", `${SEASONS.summer} Safe range: ${(PP_FACTS[sp.id] || {}).temp || ""}.`]);
  if (["jungle", "tiny"].includes(sp.vibe) || sp.id === "pacman") out.push(["Winter", SEASONS.dry]);
  out.push(["Winter", SEASONS.windows]);
  $("seasonList").innerHTML = out.map(([h, p]) => `<div class="think-item"><h4>${escapeHtml(h)}</h4><p>${escapeHtml(localize(p))}</p></div>`).join("");
  renderBlackout(sp);
}

// ---------- Materials to Strictly Avoid (Soil + Rocks tabs) ----------
document.querySelectorAll("[data-avoid]").forEach((box) => {
  const rows = (list) => list.map(([h, p]) => `<li><strong>${escapeHtml(h)}:</strong> ${escapeHtml(p)}</li>`).join("");
  box.innerHTML = `<div class="icon-head"><img src="images/icon-avoid.png" alt="" width="60" height="61" /><h4>Materials to Strictly Avoid</h4></div>
    <div class="avoid-cols"><div><h5>Every pet</h5><ul>${rows(AVOID_UNIVERSAL)}</ul></div>
    <div><h5>Specific pets</h5><ul>${rows(AVOID_ANIMAL)}</ul></div></div>`;
});

// ---------- Printables & Forms (6 one-page templates) ----------
function formHtml(f) {
  const rows = f.rows.map((r) => {
    if (r.t === "line") return `<div class="ff-line${r.half ? " half" : ""}"><span>${escapeHtml(r.label)}</span><i></i></div>`;
    if (r.t === "checks") return `<div class="ff-checks">${r.label ? `<span>${escapeHtml(r.label)}:</span>` : ""}${r.opts.map((o) => `<b>☐ ${escapeHtml(o)}</b>`).join("")}</div>`;
    if (r.t === "checklist") return `<ul class="ff-checklist">${r.items.map((x) => `<li>☐ ${escapeHtml(x)}</li>`).join("")}</ul>`;
    if (r.t === "lines") return `<div class="ff-lines"><span>${escapeHtml(r.label)}</span>${"<i></i>".repeat(r.n)}</div>`;
    if (r.t === "terms") return `<p class="ff-terms">${escapeHtml(r.text)}</p>`;
    if (r.t === "text") return `<p class="ff-text">${escapeHtml(r.text)}</p>`;
    if (r.t === "table") return `<table class="ff-table"><colgroup>${r.widths.map((w) => `<col style="width:${w}%">`).join("")}</colgroup><thead><tr>${r.cols.map((c) => `<th>${escapeHtml(c)}</th>`).join("")}</tr></thead><tbody>${
      Array.from({ length: r.n }, (_, i) => `<tr>${r.cols.map((c, j) => `<td>${j === 0 && (c === "#" ) ? i + 1 : j === 0 && c === "Day" ? ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"][i] : ""}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
    return "";
  }).join("");
  return `<div class="form-sheet">
    <div class="ff-head"><strong>${escapeHtml(f.title)}</strong><span>minipetlab.com</span></div>
    <p class="ff-sub">${escapeHtml(f.sub)}</p>
    <div class="ff-grid">${rows}</div>
    <div class="ff-sigs">${f.sigs.map((s) => `<div><i></i><span>${escapeHtml(s)}</span></div>`).join("")}</div>
    <p class="ff-foot">Educational template only — not legal or veterinary advice. · minipetlab.com</p>
  </div>`;
}
let currentForm = FORMS[0].id;
function renderForm(id) {
  currentForm = id;
  $("formPick").querySelectorAll("button").forEach((b) => { const on = b.dataset.form === id; b.classList.toggle("active", on); b.setAttribute("aria-pressed", String(on)); });
  $("formPreview").innerHTML = formHtml(FORMS.find((f) => f.id === id));
}
$("formPick").innerHTML = FORMS.map((f) => `<button type="button" class="pill-btn" data-form="${f.id}" aria-pressed="false">${escapeHtml(f.short)}</button>`).join("");
$("formPick").querySelectorAll("button").forEach((b) => b.addEventListener("click", () => renderForm(b.dataset.form)));
renderForm(currentForm);
$("printFormBtn").addEventListener("click", () => soloPrint($("formPreview").innerHTML));

// ---------- Clean-Up Crew selector (Soil tab) ----------
const cucState = { hum: "tropical", size: "s", pets: "geckofrog" };
document.querySelectorAll("[data-cuc]").forEach((row) => {
  const key = row.dataset.cuc;
  row.innerHTML = Object.entries(CUC_LABELS[key]).map(([v, label]) => `<button type="button" class="pill-btn${cucState[key] === v ? " active" : ""}" data-value="${v}" aria-pressed="${cucState[key] === v}">${escapeHtml(label)}</button>`).join("");
  wirePillRow(row, (val) => { cucState[key] = val; renderCuc(); });
});
function renderCuc() {
  const fit = CUC.filter((c) => c.hum.includes(cucState.hum) && c.size.includes(cucState.size) && c.pets.includes(cucState.pets));
  const springs = fit.filter((c) => c.kind === "Springtail"), isos = fit.filter((c) => c.kind === "Isopod");
  const card = (c) => `<div class="think-item"><h4>${escapeHtml(c.name)}</h4><p>${escapeHtml(c.note)}</p></div>`;
  let html = `<h5>Springtails</h5>${springs.length ? springs.map(card).join("") : `<p class="small-muted">Springtails struggle in fully dry tanks—keep one damp corner or under-hide spot for a small colony.</p>`}`;
  html += `<h5>Isopods</h5>${isos.length ? isos.map(card).join("") : `<p class="small-muted">No isopod is a great fit here—springtails alone will keep this tank clean.</p>`}`;
  $("cucResults").innerHTML = html;
}
renderCuc();
// Rock ID table (Rocks tab)
$("rockIdTable").innerHTML = ROCK_ID.map(([n, fizz, hard, use]) => `<div class="rockid-row"><h5>${escapeHtml(n)}</h5><p><strong>Vinegar:</strong> ${escapeHtml(fizz)}</p><p><strong>Hardness:</strong> ${escapeHtml(hard)}</p><p><strong>Tanks:</strong> ${escapeHtml(use)}</p></div>`).join("");

// ---------- Bioactive Ecosystem Partners ----------
function ecoHtml(sp, compact) {
  const e = ECO[sp.id];
  if (!e) return "";
  const bugFree = family.has("zerobug");
  const rows = [];
  if (!bugFree) rows.push(["Clean-up crew", e.cuc.length ? e.cuc.join(", ") : (e.cucNote || "None needed")]);
  rows.push(["Live plants", e.plants.join(", ")]);
  rows.push(["Natural hardscape", e.hard.join(", ")]);
  const title = bugFree ? "Bug-Free Ecosystem Partners" : "Bioactive Ecosystem Partners";
  return `<div class="eco${compact ? " eco-compact" : ""}"><p class="eco-title">🌿 ${title}</p><dl>${rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${escapeHtml(v)}</dd></div>`).join("")}</dl></div>`;
}

// ---------- Species jump bars (Pick a Pet + Plan & Shop) ----------
function wireJump(inputId) {
  const input = $(inputId), list = $(inputId + "List");
  const show = () => {
    const q = input.value.trim().toLowerCase();
    const hits = SPECIES_DATA.filter((sp) => !q || (sp.name + " " + sp.sci + " " + sp.category).toLowerCase().includes(q));
    list.innerHTML = hits.length
      ? hits.map((sp) => `<li role="option"><button type="button" data-id="${sp.id}"><strong>${escapeHtml(sp.name)}</strong><span>${escapeHtml(sp.category)} · ${escapeHtml(sp.difficulty)}</span></button></li>`).join("")
      : `<li class="jump-none">No match—try “frog”, “snake” or “fish”.</li>`;
    list.hidden = false; input.setAttribute("aria-expanded", "true");
  };
  const hide = () => { list.hidden = true; input.setAttribute("aria-expanded", "false"); };
  const pick = (id) => {
    hide(); input.value = ""; input.blur();
    openStoreList(id);
    setTimeout(() => $("careSheet").scrollIntoView({ behavior: prefersCalm() ? "auto" : "smooth", block: "start" }), 80);
  };
  input.addEventListener("input", show);
  input.addEventListener("focus", show);
  input.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { hide(); return; }
    if (e.key === "Enter") { e.preventDefault(); const b = list.querySelector("button"); if (b) pick(b.dataset.id); }
    if (e.key === "ArrowDown") { e.preventDefault(); const b = list.querySelector("button"); if (b) b.focus(); }
  });
  list.addEventListener("keydown", (e) => {
    const btns = Array.from(list.querySelectorAll("button")), i = btns.indexOf(document.activeElement);
    if (e.key === "ArrowDown" && i < btns.length - 1) { e.preventDefault(); btns[i + 1].focus(); }
    if (e.key === "ArrowUp") { e.preventDefault(); (i > 0 ? btns[i - 1] : input).focus(); }
    if (e.key === "Escape") { hide(); input.focus(); }
  });
  list.addEventListener("click", (e) => { const b = e.target.closest("button[data-id]"); if (b) pick(b.dataset.id); });
  document.addEventListener("click", (e) => { if (!e.target.closest(".jump-bar") || !input.parentElement.contains(e.target)) { if (e.target !== input) hide(); } });
}
wireJump("jumpQuiz");
wireJump("jumpPlan");

// Dead or just molting? + outage go-bag on the emergency card
$("moltList").innerHTML = MOLT.map(([h, p]) => `<div class="think-item"><h4>${escapeHtml(h)}</h4><p>${escapeHtml(p)}</p></div>`).join("");
$("goBagEm").innerHTML = GOBAG.map((g) => `☐ ${escapeHtml(g)}`).join(" &nbsp; ");

// ---------- Quiz mode toggle: Match a Pet | Match an Ecosystem ----------
const QUIZ_LEADS = { pet: "No idea what suits your room? Pick what feels right—we'll show your top 3 matches.", eco: "Not sure you want an animal at all? Match the feeling you want—from a sealed moss jar to a living rainforest.", room: "Check the room before the pet: air, light, surfaces and safety—for every age and body." };
function setQuizMode(mode) {
  document.querySelectorAll("[data-qmode]").forEach((b) => { const on = b.dataset.qmode === mode; b.classList.toggle("active", on); b.setAttribute("aria-pressed", String(on)); });
  $("petQuiz").hidden = mode !== "pet";
  $("ecoQuiz").hidden = mode !== "eco";
  $("roomQuiz").hidden = mode !== "room";
  $("quizLead").textContent = QUIZ_LEADS[mode];
}
document.querySelectorAll("[data-qmode]").forEach((b) => b.addEventListener("click", () => setQuizMode(b.dataset.qmode)));

// ---------- Ecosystem & sensory vibe quiz ----------
const eqState = { vibe: "visual", element: "plants", care: "0", fauna: "none" };
document.querySelectorAll("[data-eq]").forEach((row) => {
  const key = row.dataset.eq;
  row.innerHTML = Object.entries(ECO_LABELS[key]).map(([v, label]) => `<button type="button" class="pill-btn${eqState[key] === v ? " active" : ""}" data-value="${v}" aria-pressed="${eqState[key] === v}">${escapeHtml(label)}</button>`).join("");
  wirePillRow(row, (val) => { eqState[key] = val; });
});
function scoreBlueprint(bp) {
  if (eqState.fauna === "none" && bp.fauna === "needed") return -100;   // plants & stones only
  let s = 0;
  if (bp.vibe.includes(eqState.vibe)) s += 3;
  if (bp.element.includes(eqState.element)) s += 3;
  else if (eqState.element === "hybrid" && bp.element.includes("water")) s += 1;
  const gap = Math.abs(bp.care - +eqState.care);
  s += gap === 0 ? 2 : gap === 1 ? 0 : -3;
  if (eqState.fauna === "tiny" && bp.fauna === "none") s -= 1;
  if (eqState.fauna === "tiny" && bp.fauna !== "none") s += 1;
  return s;
}
function renderEcoQuiz() {
  const top = BLUEPRINTS.map((bp) => ({ bp, s: scoreBlueprint(bp) })).filter((r) => r.s > -50).sort((a, b) => b.s - a.s).slice(0, 3);
  $("ecoResults").innerHTML = top.map(({ bp }, i) => {
    let action;
    if (bp.go === "jar") action = `<button type="button" class="btn btn-green" data-eco-jar="1">Start with the $0 Forager Jar →</button>`;
    else if (bp.go === "words") action = `<button type="button" class="btn btn-green" data-eco-guide="inverts">Read the enclosure guide →</button>`;
    else action = `<p class="eco-pets-h">Matching pets:</p><div class="eco-pets">${bp.go.map((id) => { const sp = SPECIES_DATA.find((x) => x.id === id); return sp ? `<button type="button" class="pill-btn" data-eco-pet="${id}">${escapeHtml(sp.name)} →</button>` : ""; }).join("")}</div>`;
    return `<div class="match-card eco-card">
      <span class="match-rank">#${i + 1}</span>
      <div><span class="door-tag tag-green">${bp.fauna === "none" ? "Plants & stone" : bp.fauna === "optional" ? "Creatures optional" : "With tiny creatures"}</span> <span class="door-tag tag-orange">${escapeHtml(bp.level)}</span></div>
      <h3>${escapeHtml(bp.name)}</h3>
      <ul class="why-tags" aria-label="Senses">${bp.senses.map((x) => `<li>${escapeHtml(x)}</li>`).join("")}</ul>
      <p class="sense-note"><strong>Why it feels good:</strong> ${escapeHtml(bp.why)}</p>
      ${action}
    </div>`;
  }).join("");
  const box = $("ecoResults");
  box.querySelectorAll("[data-eco-jar]").forEach((b) => b.addEventListener("click", openJar));
  box.querySelectorAll("[data-eco-pet]").forEach((b) => b.addEventListener("click", () => openStoreList(b.dataset.ecoPet)));
  box.querySelectorAll("[data-eco-guide]").forEach((b) => b.addEventListener("click", () => { go("words"); setEncGroup(b.dataset.ecoGuide); setTimeout(() => $("encGuide").scrollIntoView({ block: "start" }), 80); }));
  box.scrollIntoView({ behavior: prefersCalm() ? "auto" : "smooth", block: "start" });
}
$("runEcoBtn").addEventListener("click", renderEcoQuiz);

// ---------- Enclosure & "-arium" guide (Hobby Dictionary) ----------
let encGroup = "all";
function setEncGroup(g) {
  encGroup = g;
  $("encChips").querySelectorAll("button").forEach((b) => { const on = b.dataset.value === g; b.classList.toggle("active", on); b.setAttribute("aria-pressed", String(on)); });
  const list = ENCLOSURES.filter(([grp]) => g === "all" || grp === g);
  $("encCount").textContent = `${list.length} of ${ENCLOSURES.length} enclosure styles`;
  $("encResults").innerHTML = list.map(([grp, name, means]) => `<div class="rock-card enc-card"><span class="rock-status word-tag">${escapeHtml(ENCLOSURE_GROUPS[grp])}</span><h4>${escapeHtml(name)}</h4><p>${escapeHtml(means)}</p></div>`).join("");
}
$("encChips").innerHTML = [["all", "All"], ...Object.entries(ENCLOSURE_GROUPS)].map(([v, l]) => `<button type="button" class="pill-btn" data-value="${v}" aria-pressed="false">${escapeHtml(l)}</button>`).join("");
$("encChips").querySelectorAll("button").forEach((b) => b.addEventListener("click", () => setEncGroup(b.dataset.value)));
setEncGroup("all");

// ---------- Links that open a specific printable form in Local & Used ----------
document.querySelectorAll("[data-openform]").forEach((el) => el.addEventListener("click", (e) => {
  e.preventDefault();
  go("local");
  setTimeout(() => { const box = $("formsBox"); box.open = true; renderForm(el.dataset.openform); box.scrollIntoView({ block: "start" }); }, 60);
}));

// ---------- One-page printables (fridge chart, poster, classroom guide) ----------
function soloPrint(html) {
  const area = $("soloPrint");
  area.innerHTML = html;
  document.body.classList.add("solo-printing");
  const done = () => { document.body.classList.remove("solo-printing"); area.innerHTML = ""; window.removeEventListener("afterprint", done); };
  window.addEventListener("afterprint", done);
  window.print();
}
$("printFridgeBtn").addEventListener("click", () => soloPrint(`<div class="fridge-chart">${$("fridgeChart").innerHTML}</div>`));
document.querySelectorAll(".solo-print").forEach((b) => b.addEventListener("click", () => {
  const src = $(b.dataset.print);
  soloPrint(`<div class="${src.className}">${src.innerHTML}</div>`);
}));

[speciesSelect, ageSelect, styleSelect, shortcutToggle].forEach((el) => el.addEventListener("change", renderCareSheet));
document.querySelectorAll(".print-btn").forEach((b) => b.addEventListener("click", () => window.print()));
document.querySelectorAll(".share-btn").forEach((b) => b.addEventListener("click", shareList));

// ==========================================
// 7. SAFETY LAB TABS (+ arrow-key support)
// ==========================================
const tabButtons = Array.from(document.querySelectorAll(".tab-btn"));

function openTab(target, focus = false) {
  tabButtons.forEach((b) => {
    const on = b.dataset.tab === target;
    b.classList.toggle("active", on);
    b.setAttribute("aria-selected", String(on));
    b.tabIndex = on ? 0 : -1;
    if (on && focus) b.focus();
    if (on) b.scrollIntoView({ block: "nearest", inline: "nearest" });
  });
  document.querySelectorAll(".tab-panel").forEach((panel) => {
    panel.classList.toggle("hidden", panel.id !== `tab-${target}`);
  });
}

tabButtons.forEach((btn, i) => {
  btn.addEventListener("click", () => openTab(btn.dataset.tab));
  btn.addEventListener("keydown", (e) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next = (i + (e.key === "ArrowRight" ? 1 : -1) + tabButtons.length) % tabButtons.length;
    openTab(tabButtons[next].dataset.tab, true);
  });
});

// Any link/button with data-open-tab="calc" (nav, quick card, soil tab) opens that tab
document.querySelectorAll("[data-open-tab]").forEach((el) => {
  el.addEventListener("click", () => {
    openTab(el.dataset.openTab);
    window.scrollTo({ top: 0, behavior: prefersCalm() ? "auto" : "smooth" });
  });
});

function renderSafetyCards(data, containerId, query = "") {
  const q = query.trim().toLowerCase();
  const filtered = data.filter((item) =>
    [item.name, item.note, item.label].some((t) => t.toLowerCase().includes(q))
  );
  $(containerId).innerHTML = filtered.length
    ? filtered.map((item) => `
      <div class="rock-card is-${item.status}">
        ${item.icon ? `<img src="images/${item.icon}.png" alt="" class="card-ic" width="56" height="56" />` : ""}
        <span class="rock-status status-${item.status}">${escapeHtml(localize(item.label))}</span>
        <h4>${escapeHtml(item.name)}</h4>
        <p>${escapeHtml(localize(item.note))}</p>
      </div>`).join("")
    : `<p class="small-muted">No matches for "${escapeHtml(query)}". Not listed? Ask store staff and check it isn't treated with pesticides or dyes.</p>`;
}

function evaluateWater() {
  const read = (id, fallback) => {
    const v = parseFloat($(id).value);
    return Number.isFinite(v) ? v : fallback;
  };
  const nh3 = read("wAmmonia", 0);
  const no2 = read("wNitrite", 0);
  const no3 = read("wNitrate", 0);
  const ph = read("wPh", 7.0);
  const box = $("waterReadout");

  let status = "safe";
  let title = "Water Looks Safe & Ready";
  let advice = `Ammonia (0) and Nitrite (0) are safe, and Nitrate (${no3} ppm) is in a healthy range.`;

  if ((nh3 > 0 || no2 > 0) && $("wNoAnimals").checked) {
    status = "caution";
    title = "Normal While Good Bacteria Grow";
    advice = "No animals in yet, so some ammonia or nitrite is expected. Keep the filter running and skip big water changes—they slow the bacteria down. When ammonia and nitrite both read 0 for a few days in a row (and nitrate starts to show), the tank is ready.";
  } else if (nh3 > 0 || no2 > 0) {
    status = "unsafe";
    title = "Action Needed: Fresh Waste (Ammonia or Nitrite) Detected";
    advice = "Your tank's good bacteria aren't ready yet, or it's overloaded. Swap 30–50% of the water (with chlorine-remover drops) right away, feed lightly, and wait until both Ammonia and Nitrite read 0 before adding new animals.";
  } else if (no3 >= 80) {
    status = "unsafe";
    title = "Very High Nitrate (Old Waste) — Change Water Today";
    advice = `Nitrates are at ${no3} ppm. Do two 30% water changes a day apart (big sudden swaps can shock fish and shrimp), then keep up weekly changes.`;
  } else if (no3 >= 40) {
    status = "caution";
    title = "High Nitrate (Old Waste) — Time for a Water Change";
    advice = `Nitrates are at ${no3} ppm. Do a 25–30% water change and consider adding fast-growing live plants to help soak up waste.`;
  } else if (ph < 6.0 || ph > 8.4) {
    status = "caution";
    title = "Extreme pH Reading";
    advice = `A pH of ${ph} is outside the comfort zone for most common pet fish. Check for limestone/Seiryu rock (raises pH) or driftwood/aqua-soil (lowers pH).`;
  }

  box.className = `water-readout status-${status}`;
  box.innerHTML = `<strong>${title}</strong><p>${escapeHtml(advice)}</p>`;
}

["wAmmonia", "wNitrite", "wNitrate", "wPh"].forEach((id) => $(id).addEventListener("input", evaluateWater));
$("wNoAnimals").addEventListener("change", evaluateWater);

$("plantSearch").addEventListener("input", (e) => renderSafetyCards(PLANTS_DATA, "plantResults", e.target.value));
$("soilSearch").addEventListener("input", (e) => renderSafetyCards(SOIL_DATA, "soilResults", e.target.value));
$("rockSearch").addEventListener("input", (e) => renderSafetyCards(ROCKS_DATA, "rockResults", e.target.value));

// ==========================================
// 8. TANK VOLUME, FILLED WEIGHT & BIOACTIVE SOIL CALCULATOR
// ==========================================
// All maths is done in centimetres & litres, then shown in both metric and imperial.
const CM_PER_IN = 2.54;
const L_PER_USGAL = 3.785;
const LB_PER_KG = 2.2046;

// Common sizes, stored in inches [L, W, H]
const TANK_PRESETS = {
  aquarium: [
    { label: "5 gal (16×8×10\")", dims: [16, 8, 10] },
    { label: "10 gal (20×10×12\")", dims: [20, 10, 12] },
    { label: "20 gal high (24×12×16\")", dims: [24, 12, 16] },
    { label: "20 gal long (30×12×12\")", dims: [30, 12, 12] },
    { label: "29 gal (30×12×18\")", dims: [30, 12, 18] },
    { label: "40 gal breeder (36×18×16\")", dims: [36, 18, 16] },
    { label: "55 gal (48×13×21\")", dims: [48, 13, 21] },
    { label: "75 gal (48×18×21\")", dims: [48, 18, 21] }
  ],
  terrarium: [
    { label: "12×12×18\" (juvenile gecko / frog)", dims: [12, 12, 18] },
    { label: "18×18×24\" (tree frog)", dims: [18, 18, 24] },
    { label: "18×18×36\" (adult crested gecko)", dims: [18, 18, 36] },
    { label: "24×18×18\"", dims: [24, 18, 18] },
    { label: "36×18×18\" (leopard gecko)", dims: [36, 18, 18] },
    { label: "48×24×24\" (4×2×2 ft — dragons, snakes)", dims: [48, 24, 24] }
  ]
};

// Typical bulk densities (kg per litre)
const SUBSTRATE = {
  sand: { name: "sand", kgPerL: 1.6 },
  gravel: { name: "gravel", kgPerL: 1.5 },
  soil: { name: "aqua-soil", kgPerL: 1.0 },
  none: { name: "none", kgPerL: 0 }
};

const SOIL_RECIPES = {
  arid: {
    name: "Arid / Desert mix",
    kgPerL: 1.25,
    parts: [["Organic fertilizer-free topsoil", 0.7], ["Washed play sand", 0.3]]
  },
  tropical: {
    name: "Tropical mix",
    kgPerL: 0.6,
    parts: [["Organic topsoil", 0.4], ["Coco fiber / orchid bark", 0.3], ["Sphagnum moss", 0.2], ["Horticultural charcoal", 0.1]]
  }
};

const calcState = { mode: "aquarium", unit: "in" };
const calcInputs = ["cLen", "cWid", "cHei", "cSubDepth", "cDrain", "cSoil"].map($);

const toCm = (v) => (calcState.unit === "in" ? v * CM_PER_IN : v);
const num = (id) => {
  const v = parseFloat($(id).value);
  return Number.isFinite(v) && v > 0 ? v : 0;
};
const fmt = (n, d = 0) => n.toLocaleString("en-CA", { maximumFractionDigits: d, minimumFractionDigits: d });
const roundTo = (n, step) => Math.round(n / step) * step;

// Glass thickness grows with water height (rule of thumb for standard glass tanks)
function glassMm(heightCm, mode) {
  if (mode === "terrarium") return heightCm <= 60 ? 4 : 5;
  if (heightCm <= 30) return 5;
  if (heightCm <= 45) return 6;
  if (heightCm <= 60) return 8;
  return 10;
}
function glassKg(Lc, Wc, Hc, mode) {
  const areaM2 = (Lc * Wc + 2 * Lc * Hc + 2 * Wc * Hc) / 10000;
  return areaM2 * (glassMm(Hc, mode) / 1000) * 2500 * 1.1; // +10% for trim, lid & silicone
}

function fillPresets() {
  const sel = $("tankPreset");
  sel.innerHTML = `<option value="">— Type my own size —</option>` +
    TANK_PRESETS[calcState.mode].map((p, i) => `<option value="${i}">${escapeHtml(p.label)}</option>`).join("");
}

function setDims(dimsIn) {
  const conv = (v) => (calcState.unit === "in" ? v : roundTo(v * CM_PER_IN, 0.5));
  $("cLen").value = conv(dimsIn[0]);
  $("cWid").value = conv(dimsIn[1]);
  $("cHei").value = conv(dimsIn[2]);
}

function setDefaultsForMode() {
  const inch = calcState.unit === "in";
  fillPresets();
  if (calcState.mode === "aquarium") {
    $("tankPreset").value = "3";               // 20 gal long
    setDims(TANK_PRESETS.aquarium[3].dims);
    $("cSubDepth").value = inch ? 2 : 5;
  } else {
    $("tankPreset").value = "4";               // 36×18×18
    setDims(TANK_PRESETS.terrarium[4].dims);
    applyClimateDefaults();
  }
  document.querySelectorAll(".aq-only").forEach((el) => el.classList.toggle("hidden", calcState.mode !== "aquarium"));
  document.querySelectorAll(".te-only").forEach((el) => el.classList.toggle("hidden", calcState.mode !== "terrarium"));
}

function applyClimateDefaults() {
  const inch = calcState.unit === "in";
  const tropical = $("cClimate").value === "tropical";
  $("cDrain").value = tropical ? (inch ? 1.5 : 4) : 0;
  $("cSoil").value = inch ? (tropical ? 3 : 4) : (tropical ? 7.5 : 10);
}

function switchUnit(newUnit) {
  if (newUnit === calcState.unit) return;
  const factor = newUnit === "cm" ? CM_PER_IN : 1 / CM_PER_IN;
  calcInputs.forEach((el) => {
    const v = parseFloat(el.value);
    if (Number.isFinite(v)) el.value = roundTo(v * factor, 0.5);
  });
  calcState.unit = newUnit;
  document.querySelectorAll(".unit-lbl").forEach((el) => { el.textContent = `(${newUnit})`; });
}

function card(key, value, sub = "", extraClass = "") {
  return `<div class="calc-card ${extraClass}"><span class="calc-k">${key}</span><span class="calc-v">${value}</span>${sub ? `<span class="calc-s">${sub}</span>` : ""}</div>`;
}

// Furniture verdict, based on total filled weight (pounds, because furniture is usually rated in lb)
function verdictCard(totalKg, mode) {
  const lb = totalKg * LB_PER_KG;
  let cls, head, text;
  if (lb < 60) {
    cls = "status-safe";
    head = "Safe on most sturdy furniture";
    text = "Fine on most sturdy solid-wood desks or dressers. Keep it level and away from the edge.";
  } else if (lb < 150) {
    cls = "status-caution";
    head = "Needs a real stand or strong shelf";
    text = "Use a real wood stand, a heavy-duty metal shelf, or an aquarium stand. Skip hollow particle-board (flat-pack) desks—water spills make them swell and collapse.";
  } else {
    cls = "status-heavy";
    head = "Dedicated stand only";
    text = "Use a dedicated aquarium stand or a DIY 2×4 wood stand only.";
    if (lb >= 400) text += " At this weight, place it against a load-bearing wall, across the floor joists, and check your lease or condo rules first.";
  }
  const extra = mode === "terrarium"
    ? `<p class="calc-tip"><strong>Terrarium tip:</strong> heavy-duty metal garage shelving is a budget-friendly way to stack reptile and bug terrariums. Check the weight rating per shelf. Don't use it for big water-filled aquariums unless it's rated for the full filled weight.</p>`
    : "";
  return `<div class="calc-card wide verdict ${cls}">
    <span class="calc-k">Will my desk hold it?</span>
    <span class="calc-v">${head}</span>
    <span class="verdict-wt">≈ ${isUS() ? `${fmt(lb)} lb (${fmt(totalKg)} kg)` : `${fmt(totalKg)} kg (${fmt(lb)} lb)`} when ${mode === "aquarium" ? "filled" : "set up"}</span>
    <p>${text}</p>
    <p class="calc-tip"><strong>The "Sit Test":</strong> if you wouldn't feel safe with two adults sitting on that table and wiggling, don't put a full tank on it.</p>
    ${extra}
  </div>`;
}

function renderCalc() {
  const out = $("calcOut");
  const Lc = toCm(num("cLen")), Wc = toCm(num("cWid")), Hc = toCm(num("cHei"));
  if (!Lc || !Wc || !Hc) {
    out.innerHTML = `<p class="small-muted">Enter length, width and height (or pick a common size) to see your numbers.</p>`;
    return;
  }

  const grossL = (Lc * Wc * Hc) / 1000;
  const areaM2 = (Lc * Wc) / 10000;
  const areaSqFt = areaM2 * 10.764;
  const glass = glassKg(Lc, Wc, Hc, calcState.mode);
  let html = "";
  // Canada: litres & kg first. USA: gallons & lb first. The other unit shows in brackets.
  const vol = (L, d = 0) => (isUS() ? `${fmt(L / L_PER_USGAL, 1)} US gal` : `${fmt(L, d)} L`);
  const volAlt = (L) => (isUS() ? `${fmt(L)} L` : `${fmt(L / L_PER_USGAL, 1)} US gal`);
  const wt = (kg, d = 0) => (isUS() ? `${fmt(kg * LB_PER_KG, d && kg * LB_PER_KG < 20 ? 1 : 0)} lb` : `${fmt(kg, d && kg < 10 ? 1 : 0)} kg`);
  const wtAlt = (kg, d = 0) => (isUS() ? `${fmt(kg, d && kg < 10 ? 1 : 0)} kg` : `${fmt(kg * LB_PER_KG, d && kg * LB_PER_KG < 20 ? 1 : 0)} lb`);
  const soilVol = (L, short) => (isUS() ? `${fmt(L * 1.0567, 1)} qt${short ? "" : ` (${fmt(L, 1)} L)`}` : `${fmt(L, 1)} L${short ? "" : ` (${fmt(L * 1.0567, 1)} qt)`}`);

  if (calcState.mode === "aquarium") {
    const subType = SUBSTRATE[$("cSubType").value];
    const subCm = subType.kgPerL ? toCm(num("cSubDepth")) : 0;
    const gapCm = 2.5; // water usually sits ~1" below the rim
    const waterH = Math.max(0, Hc - subCm - gapCm);
    const waterL = (Lc * Wc * waterH) / 1000;
    const subL = (Lc * Wc * subCm) / 1000;
    const subKg = subL * subType.kgPerL;
    const waterKg = waterL;                      // 1 L of fresh water ≈ 1 kg
    const totalKg = waterKg + subKg + glass;
    const changeL = waterL * 0.25;
    const heaterLo = roundTo(waterL * 0.8, 5), heaterHi = roundTo(waterL * 1.3, 5);
    const flowLo = roundTo(waterL * 4, 10), flowHi = roundTo(waterL * 6, 10);

    html += verdictCard(totalKg, "aquarium");
    html += card("Tank size", vol(grossL, 0), `${volAlt(grossL)} · total glass volume`);
    html += card("Real water inside", `≈ ${vol(waterL)}`, `${volAlt(waterL)} after sand &amp; 1" gap (decor takes a little more)`);
    html += card("Weight breakdown", `≈ ${wt(totalKg)}`, `${wtAlt(totalKg)} · water ${wt(waterKg)} + glass ${wt(glass)}${subKg ? ` + ${subType.name} ${wt(subKg)}` : ""}`);
    if (subKg) html += card(`${subType.name[0].toUpperCase() + subType.name.slice(1)} to buy`, `≈ ${wt(subKg, 1)}`, `${wtAlt(subKg, 1)} · ${fmt(subL, 1)} L (bags list kg or lb—round up)`);
    html += card("Heater size", `${heaterLo}–${heaterHi} W`, "Use the higher end for cool basements. Cool-water pets (axolotls, White Clouds) skip the heater.");
    html += isUS()
      ? card("Filter rating", `${fmt(flowLo / L_PER_USGAL)}–${fmt(flowHi / L_PER_USGAL)} GPH`, `≈ ${fmt(flowLo)}–${fmt(flowHi)} L/h. Bettas, shrimp &amp; axolotls want the gentle end.`)
      : card("Filter rating", `${fmt(flowLo)}–${fmt(flowHi)} L/h`, `≈ ${fmt(flowLo / L_PER_USGAL)}–${fmt(flowHi / L_PER_USGAL)} GPH. Bettas, shrimp &amp; axolotls want the gentle end.`);
    html += isUS()
      ? card("25% water change", `≈ ${fmt(changeL / L_PER_USGAL, 1)} US gal`, `about ${Math.max(1, Math.ceil(changeL / L_PER_USGAL / 2))} × 2-gallon bucket${changeL / L_PER_USGAL > 2 ? "s" : ""} of tap water + chlorine-remover drops`)
      : card("25% water change", `≈ ${fmt(changeL)} L`, `about ${Math.max(1, Math.ceil(changeL / 10))} × 10 L bucket${changeL > 10 ? "s" : ""} of tap water + chlorine-remover drops`);
    const chGal = changeL / L_PER_USGAL, fullGal = waterL / L_PER_USGAL;
    html += card("Water conditioner (approx.)", `≈ ${fmt(chGal / 10, 1)}–${fmt(chGal / 2, 1)} mL`, `for each 25% change (full fill: ≈ ${fmt(fullGal / 10, 1)}–${fmt(fullGal / 2, 1)} mL). Concentrated drops are often ~1 mL per 10 US gal; regular ones ~5 mL per 10 gal. Always follow your bottle's label.`);
  } else {
    const recipe = SOIL_RECIPES[$("cClimate").value];
    const drainCm = toCm(num("cDrain"));
    const soilCm = toCm(num("cSoil"));
    const drainL = (Lc * Wc * drainCm) / 1000;
    const soilL = (Lc * Wc * soilCm) / 1000;
    const soilBuyL = soilL * 1.1;                 // +10% because soil settles
    const soilKg = soilL * recipe.kgPerL;
    const totalKg = glass + soilKg + drainL * 0.4; // LECA ≈ 0.4 kg/L
    const isopods = Math.max(10, roundTo(areaSqFt * 5, 5));
    const springtails = Math.max(1, Math.ceil(areaSqFt / 4));

    html += verdictCard(totalKg, "terrarium");
    html += isUS()
      ? card("Floor space", `${fmt(areaSqFt, 1)} sq ft`, `${fmt(areaM2, 2)} m² · ${fmt(grossL / L_PER_USGAL)} US gal enclosure`)
      : card("Floor space", `${fmt(areaM2, 2)} m²`, `${fmt(areaSqFt, 1)} sq ft · ${fmt(grossL)} L enclosure`);
    if (drainL > 0) html += card("Clay-ball drainage layer", `≈ ${soilVol(drainL)}`, "Sold as LECA. Cover with a mesh barrier so soil doesn't wash down.");
    html += `<div class="calc-card"><span class="calc-k">${escapeHtml(recipe.name)} to buy</span><span class="calc-v">≈ ${soilVol(soilBuyL)}</span><span class="calc-s">includes 10% extra for settling</span><ul>${
      recipe.parts.map(([name, share]) => `<li>${escapeHtml(name)}: ${soilVol(soilBuyL * share, true)}</li>`).join("")
    }</ul></div>`;
    html += card("Clean-up crew", `${isopods} isopods`, `+ ${springtails} springtail culture${springtails > 1 ? "s" : ""}. Add a 1–2 cm (½") layer of dried leaf litter on top.`);
    html += card("Weight breakdown", `≈ ${wt(totalKg)}`, `${wtAlt(totalKg)} · glass ${wt(glass)} + soil ${wt(soilKg)} (moist). Use a sturdy, level surface.`);
    if (soilCm < 5 && $("cClimate").value === "arid") {
      html += `<div class="calc-card wide status-caution"><span class="calc-k">Tip</span><p>Burrowers like leopard geckos and skinks enjoy 10 cm (4") or more of soil so they can dig and so plants can root.</p></div>`;
    }
  }
  out.innerHTML = html;
}

wirePillRow(document.querySelector('[data-calc="mode"]'), (val) => {
  calcState.mode = val;
  setDefaultsForMode();
  renderCalc();
});
wirePillRow(document.querySelector('[data-calc="unit"]'), (val) => {
  switchUnit(val);
  renderCalc();
});

$("tankPreset").addEventListener("change", (e) => {
  if (e.target.value === "") return;
  setDims(TANK_PRESETS[calcState.mode][Number(e.target.value)].dims);
  renderCalc();
});
["cLen", "cWid", "cHei"].forEach((id) => $(id).addEventListener("input", () => { $("tankPreset").value = ""; renderCalc(); }));
["cSubDepth", "cDrain", "cSoil"].forEach((id) => $(id).addEventListener("input", renderCalc));
$("cSubType").addEventListener("change", renderCalc);
$("cClimate").addEventListener("change", () => { applyClimateDefaults(); renderCalc(); });

// ==========================================
// 9. SCREENS: home matrix + 4 tool views (uses #hash so the phone's Back button works)
// ==========================================
const VIEWS = ["home", "quiz", "plan", "safety", "local", "words", "passport", "community-lab", "about"];
// old links from the previous version still land in the right place
const OLD_HASHES = { "quiz-section": "quiz", "builder-section": "plan", "safety-lab": "safety", "find-section": "local", top: "home" };

function showView(name) {
  if (!VIEWS.includes(name)) name = "home";
  VIEWS.forEach((v) => { $("view-" + v).hidden = v !== name; });
  document.title = name === "home"
    ? "Mini Pet Lab — Small pet, big questions? Start here."
    : `${$("title-" + name).textContent} · Mini Pet Lab`;
  window.scrollTo(0, 0);
  if (name !== "home") $("title-" + name).focus({ preventScroll: true });
}

function go(name) {
  if (location.hash.slice(1) === name) routeFromHash();
  else location.hash = name;
}

function routeFromHash() {
  const h = location.hash.slice(1);
  if (h === "words" || h === "dictionary") {   // #words or #dictionary opens the Hobby Dictionary screen
    showView("words");
    if (!matchMedia("(pointer: coarse)").matches) setTimeout(() => $("wordSearch").focus({ preventScroll: true }), 50);
    return;
  }
  showView(OLD_HASHES[h] || h || "home");
}

document.querySelectorAll("[data-go]").forEach((el) => {
  el.addEventListener("click", (e) => {
    e.preventDefault();
    go(el.dataset.go);
    if (el.dataset.opentab) setTimeout(() => openTab(el.dataset.opentab), 30);
    if (el.dataset.focus) setTimeout(() => { const t = $(el.dataset.focus); if (t.tagName === "DETAILS") t.open = true; t.scrollIntoView({ block: "center" }); t.focus({ preventScroll: true }); }, 60);
  });
});
window.addEventListener("hashchange", routeFromHash);

// ==========================================
// 10. BACK-TO-TOP ARROW
// ==========================================
const toTop = $("toTop");
let topTick = false;
window.addEventListener("scroll", () => {
  if (topTick) return;
  topTick = true;
  requestAnimationFrame(() => {
    toTop.hidden = window.scrollY < 400;
    topTick = false;
  });
}, { passive: true });
toTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: prefersCalm() ? "auto" : "smooth" });
  const title = document.querySelector(".view:not([hidden]) .view-title, #homeTitle");
  if (title) title.focus({ preventScroll: true });
});

// ==========================================
// 11. TRANSLATE (Google Translate page link — no Google script loaded on our site)
// ==========================================
// Google retired its embeddable "website translator" box in Oct 2026, so instead we send the
// visitor to translate.google.com, which shows this whole site translated (links keep working).
const SITE_URL = "https://minipetlab.com/";
const langSelect = $("langSelect");
const onTranslatedCopy = /\.translate\.goog$/.test(location.hostname);
const onOwnSite = /(^|\.)minipetlab\.com$/.test(location.hostname);

if (onTranslatedCopy) $("langBack").hidden = false;   // show an "English" button to get back

langSelect.addEventListener("change", () => {
  const lang = langSelect.value;
  if (!lang) return;
  if (!navigator.onLine) { langSelect.value = ""; toast(OFFLINE_MSG); return; }
  const current = VIEWS.find((v) => !$("view-" + v).hidden) || "home";
  const page = SITE_URL + (current === "home" ? "" : "#" + current);
  const url = `https://translate.google.com/translate?sl=en&tl=${encodeURIComponent(lang)}&hl=${encodeURIComponent(lang)}&u=${encodeURIComponent(page)}`;
  langSelect.value = "";
  if (onOwnSite || onTranslatedCopy) {
    location.href = url;                       // same tab on the real website
  } else {
    const a = document.createElement("a");     // previews/other hosts: open in a new tab
    a.href = url; a.target = "_blank"; a.rel = "noopener";
    document.body.appendChild(a); a.click(); a.remove();
  }
});

// ==========================================
// 12. HOBBY DICTIONARY SEARCH
// ==========================================
let wordCat = "all";
$("wordChips").innerHTML = [["all", "All"], ...Object.entries(WORD_CATS)]
  .map(([k, label]) => `<button type="button" class="pill-btn${k === "all" ? " active" : ""}" data-value="${k}" aria-pressed="${k === "all"}">${label}</button>`)
  .join("");
wirePillRow($("wordChips"), (val) => { wordCat = val; renderWords(); });

function renderWords() {
  const q = $("wordSearch").value.trim().toLowerCase();
  const list = WORDS.filter((w) =>
    (wordCat === "all" || w.cat === wordCat) &&
    (!q || [w.term, w.also, w.means].some((t) => t.toLowerCase().includes(q)))
  );
  $("wordCount").textContent = `${list.length} of ${WORDS.length} terms`;
  $("wordResults").innerHTML = list.length
    ? list.map((w) => `
      <div class="rock-card word-card">
        ${WORD_ICONS[w.term] ? `<img src="images/${WORD_ICONS[w.term]}.png" alt="" class="card-ic" width="56" height="56" />` : ""}
        <span class="rock-status word-tag t-${w.cat}">${WORD_CATS[w.cat]}</span>
        <h4>${escapeHtml(w.term)}</h4>
        <p>${escapeHtml(w.means)}</p>
        <p class="why"><strong>Why it matters:</strong> ${escapeHtml(w.why)}</p>
      </div>`).join("")
    : `<p class="small-muted">No match for "${escapeHtml($("wordSearch").value)}". Try a shorter word, or ask store staff to spell it.</p>`;
}
$("wordSearch").addEventListener("input", renderWords);

// ==========================================
// 13. CHECK MY CITY'S PET RULES (opens a Google search in a new tab)
// ==========================================
function openSearch(q) {
  if (!navigator.onLine) { toast(OFFLINE_MSG); return; }
  const a = document.createElement("a");
  a.href = "https://www.google.com/search?q=" + encodeURIComponent(q);
  a.target = "_blank"; a.rel = "noopener";
  document.body.appendChild(a); a.click(); a.remove();
}
$("cityForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const place = $("cityInput").value.trim();
  if (!place) return $("cityInput").focus();
  openSearch(`${place} animal control ${isUS() ? "ordinance" : "bylaw"} exotic pets`);
});
$("permitBtn").addEventListener("click", () => {
  const place = $("cityInput").value.trim();
  if (!place) { $("cityInput").focus(); return; }
  openSearch(`${place} ${isUS() ? "state wildlife agency" : "provincial wildlife agency"} exotic pets reptiles amphibians permit rules`);
});

// ==========================================
// 14. CANADA / USA SWITCH (saved like Calm Mode)
// ==========================================
function setCalcUnit(u) {
  switchUnit(u);
  document.querySelectorAll('[data-calc="unit"] .pill-btn').forEach((b) => {
    const on = b.dataset.value === u;
    b.classList.toggle("active", on);
    b.setAttribute("aria-pressed", String(on));
  });
}
function applyRegion(r, fromUser) {
  region = r === "us" ? "us" : "ca";
  store.set("mpl_region", region);
  document.body.classList.toggle("region-us", isUS());
  document.querySelectorAll(".region-toggle button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.region === region)));
  setCalcUnit(isUS() ? "in" : "cm");
  if (!fromUser) setDefaultsForMode();
  if (quizRun) renderQuizMatches();
  if (window.roomRun) renderRoom();
  renderCompare();
  renderCareSheet();
  renderSafetyCards(PLANTS_DATA, "plantResults", $("plantSearch").value);
  renderSafetyCards(SOIL_DATA, "soilResults", $("soilSearch").value);
  renderSafetyCards(AIR_DATA, "airResults");
  renderSafetyCards(ROCKS_DATA, "rockResults", $("rockSearch").value);
  renderCalc();
  if (typeof renderPassport === "function" && $("ppBook")) renderPassport();
}
document.querySelectorAll(".region-toggle button").forEach((b) => b.addEventListener("click", () => applyRegion(b.dataset.region, true)));


// ==========================================
// 15. QUICK DEFINITION SHEET (tap a dotted word in a store list)
// ==========================================
const termPop = $("termPop");
let termReturn = null;
function openTerm(termName, fromEl) {
  const w = WORDS.find((x) => x.term === termName);
  if (!w) return;
  $("termPopCat").textContent = WORD_CATS[w.cat];
  $("termPopCat").className = `rock-status word-tag t-${w.cat}`;
  $("termPopTitle").textContent = w.term;
  $("termPopMeans").textContent = w.means;
  $("termPopWhy").textContent = w.why;
  termReturn = fromEl;
  termPop.hidden = false;
  termPop.querySelector(".term-close").focus({ preventScroll: true });
}
function closeTerm() {
  if (termPop.hidden) return;
  termPop.hidden = true;
  if (termReturn) termReturn.focus({ preventScroll: true });
}
document.addEventListener("click", (e) => {
  const t = e.target.closest(".term");
  if (t) { e.preventDefault(); openTerm(t.dataset.term, t); return; }
  if (!termPop.hidden && !e.target.closest("#termPop")) closeTerm();
});
termPop.querySelector(".term-close").addEventListener("click", closeTerm);
termPop.querySelector(".term-more").addEventListener("click", () => { termPop.hidden = true; });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeTerm(); });

// ==========================================
// 16. SHARE / COPY LIST (text it to a partner or save it in Notes)
// ==========================================
let toastTimer;
function toast(msg) {
  const t = $("toast");
  t.textContent = msg;
  t.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { t.hidden = true; }, 3200);
}
function listText() {
  const items = (id) => Array.from($(id).querySelectorAll("li")).map((li) => "☐ " + li.textContent.trim());
  return [
    `Mini Pet Lab store list — ${$("sheetTitle").textContent}`,
    "",
    "TRIP 1 — buy today (build the home first):",
    ...items("trip1List"),
    "",
    "TRIP 2 — buy later (creature & food):",
    ...items("trip2List"),
    "",
    `Setup ≈ ${$("priceSetup").textContent} · Animal & food ≈ ${$("priceAnimal").textContent} · Monthly ≈ ${$("priceMonthly").textContent}`,
    `${$("priceLifeLabel").textContent}: ${$("priceLife").textContent} ${cur()} (vet visits not included)`,
    "Free, ad-free guide: https://minipetlab.com"
  ].join("\n");
}
async function shareList() {
  const text = listText();
  if (navigator.share) {
    try { await navigator.share({ title: "Mini Pet Lab store list", text }); return; }
    catch (err) { if (err && err.name === "AbortError") return; }
  }
  try {
    await navigator.clipboard.writeText(text);
    toast("List copied—paste it into a text or your Notes app.");
  } catch (err) {
    const ta = document.createElement("textarea");
    ta.value = text; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select();
    let ok = false;
    try { ok = document.execCommand("copy"); } catch (e2) { ok = false; }
    ta.remove();
    toast(ok ? "List copied—paste it into a text or your Notes app." : "Couldn't copy here—try Print / Save PDF instead.");
  }
}

// ==========================================
// 17. PET-STORE DEAD ZONES: everything works offline after the page loads.
//     Outside links need signal, so we say so instead of showing a broken page.
// ==========================================
const OFFLINE_MSG = "You're offline—this link needs signal. Everything else on Mini Pet Lab still works.";
document.addEventListener("click", (e) => {
  const a = e.target.closest('a[target="_blank"]');
  if (a && !navigator.onLine) { e.preventDefault(); toast(OFFLINE_MSG); }
});
// Save the site on the phone for offline use (only on the real website)
if ("serviceWorker" in navigator && (onOwnSite || /\.github\.io$/.test(location.hostname))) {
  window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
}


// ==========================================
// 18. PET & STONE PASSPORT (runs only in this tab — nothing is stored anywhere)
// ==========================================
// Climate facts for the passport "At-a-Glance" panel. °C is converted to °F in US mode.

const pp = { type: "pet", layout: "pages", photoUrl: "" };   // in-memory only

// Fill the dropdowns
CATEGORY_ORDER.forEach((cat) => {
  const list = SPECIES_DATA.filter((sp) => sp.category === cat);
  if (!list.length) return;
  const g = document.createElement("optgroup");
  g.label = cat === "Invertebrate" ? "Invertebrates" : cat === "Aquatic" ? "Aquatic (Fish & Shrimp)" : cat + "s";
  list.forEach((sp) => { const o = document.createElement("option"); o.value = sp.id; o.textContent = sp.name; g.appendChild(o); });
  $("ppSpecies").appendChild(g);
});
$("ppRock").innerHTML = ROCKS_DATA.map((r, i) => `<option value="${i}">${escapeHtml(r.name)}</option>`).join("") + `<option value="custom">Other / Custom…</option>`;

const meter = (n, max = 5) => `<span class="pp-meter" role="img" aria-label="${n} of ${max}">${Array.from({ length: max }, (_, i) => `<i class="${i < n ? "on" : ""}"></i>`).join("")}</span>`;
const badge = (label, value) => `<div class="pp-badge"><span>${label}</span><strong>${value}</strong></div>`;
const ppList = (items) => `<ul>${items.map((t) => `<li>${t}</li>`).join("")}</ul>`;
const lines = (label, hint = "") => `<div class="pp-line"><span>${label}</span>${hint ? `<em>${hint}</em>` : ""}</div>`;

function ppDateText() {
  const v = $("ppDate").value;
  if (!v) return "";
  const [y, m, d] = v.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString(isUS() ? "en-US" : "en-CA", { year: "numeric", month: "long", day: "numeric" });
}

function renderPassport() {
  const isPet = pp.type === "pet";
  const name = $("ppName").value.trim();
  const note = $("ppNote").value.trim();
  const date = ppDateText();
  const photo = pp.photoUrl
    ? `<img src="${pp.photoUrl}" alt="Photo of ${escapeHtml(name || "your pet")}" />`
    : `<div class="pp-nophoto"><img src="images/logo-print.png" alt="" /><span>Add a photo</span></div>`;
  const brand = `<div class="pp-brand"><img src="images/logo-print.png" alt="" /> MINI PET LAB · ${isPet ? "PET" : "STONE"} PASSPORT</div>`;
  const foot = (n) => `<div class="pp-foot"><span>minipetlab.com · General guidance, not vet advice</span><b>${n}</b></div>`;
  let cover, specs, tips, back;

  if (isPet) {
    const sp = SPECIES_DATA.find((x) => x.id === $("ppSpecies").value) || SPECIES_DATA[0];
    const ex = EXTRAS[sp.id] || {}; const f = PP_FACTS[sp.id] || {};
    const life = lifespanOf(sp);
    const food = sp.trip2[1] ? localize(sp.trip2[1]) : FOOD_LABEL[sp.food];
    cover = `${brand}
      <div class="pp-photo">${photo}</div>
      <h3 class="pp-name">${escapeHtml(name || sp.name)}</h3>
      <p class="pp-species">${escapeHtml(sp.name)} · <em>${escapeHtml(sp.sci)}</em></p>
      <dl class="pp-ids"><div><dt>Type</dt><dd>${escapeHtml(sp.category)}</dd></div><div><dt>Gotcha Day</dt><dd>${escapeHtml(date) || "________________"}</dd></div><div><dt>Level</dt><dd>${escapeHtml(sp.difficulty)}</dd></div></dl>
      <div class="pp-index"><h4>Index</h4><ol>
        <li><b>01</b> At-a-Glance Specs <span>p.2</span></li><li><b>02</b> Tips &amp; Cheat Codes <span>p.3</span></li>
        <li><b>03</b> Honest Cons &amp; Safety <span>p.3</span></li><li><b>04</b> Sitter &amp; Vet Notes <span>p.4</span></li></ol></div>
      ${foot(1)}`;
    specs = `<h4 class="pp-h"><b>01</b> At-a-Glance Specs</h4>
      <div class="pp-badges">
        ${badge("Lifespan", escapeHtml(life))}
        ${badge("Home", escapeHtml(localize(ex.home || "")))}
        ${badge("Temperature", escapeHtml(localize(f.temp || "")))}
        ${badge(sp.vibe === "water" ? "Water" : "Humidity", escapeHtml(f.air || ""))}
        ${badge("Diet", escapeHtml(food))}
        ${badge("Weekly care", TIME_TXT[sp.time])}
      </div>
      <div class="pp-meters">
        <div><span>Difficulty</span>${meter(LEVEL[sp.difficulty] || 2)}<em>${escapeHtml(sp.difficulty)}</em></div>
        <div><span>Care time</span>${meter({ low: 1, med: 3, high: 5 }[sp.time])}<em>${TIME_TXT[sp.time]}</em></div>
        <div><span>Handling</span>${meter(sp.handling === "hold" ? 4 : 1)}<em>${sp.handling === "hold" ? "Gentle handling OK" : "Watch-only"}</em></div>
      </div>
      <div class="pp-cost"><div><span>Setup</span><strong>$${money(sp.prices.simple[0])}–$${money(sp.prices.simple[1])}</strong></div><div><span>Animal &amp; food</span><strong>$${money(sp.prices.animal[0])}–$${money(sp.prices.animal[1])}</strong></div><div><span>Monthly</span><strong>$${money(sp.prices.monthly[0])}–$${money(sp.prices.monthly[1])}</strong></div></div>
      <p class="pp-small">Approx. ${cur()} estimates, Dec 2026. ${ex.grow ? "Grows up: " + escapeHtml(localize(ex.grow)) : ""}</p>
      ${foot(2)}`;
    const tipList = [localize(sp.waitNote), ...sp.shortcuts.slice(0, 2).map(localize)];
    if (sp.ageNote) tipList.push(localize(sp.ageNote.adult));
    const cons = [`Big commitment: lives ${life}.`, ...sp.traps.map((t) => localize(t))];
    const safe = safetyLines(sp, ex).filter(([k]) => k !== "Goodbye plan").slice(0, 3);
    tips = `<h4 class="pp-h"><b>02</b> Tips &amp; Cheat Codes</h4>${ppList(tipList.slice(0, 4).map(escapeHtml))}
      <h4 class="pp-h"><b>03</b> Honest Cons &amp; Safety</h4>${ppList(cons.slice(0, 4).map(escapeHtml))}
      <div class="pp-safe">${ppList(safe.map(([k, v]) => `<strong>${escapeHtml(k)}:</strong> ${escapeHtml(v)}`))}
      <p><strong>Goodbye plan:</strong> never release pets outdoors—rehome or ask a local shop.</p></div>
      ${foot(3)}`;
    const routine = (sp.timeline.find((t) => /routine|daily/i.test(t.stage)) || sp.timeline[2]).text;
    back = `<h4 class="pp-h"><b>04</b> Sitter &amp; Vet Notes <img src="images/icon-vet.png" alt="" class="pp-h-ic" /></h4>
      ${lines("Exotic-pet vet &amp; phone")}
      ${lines("Emergency contact")}
      ${lines("Food &amp; amount", escapeHtml(food.split(" + ")[0].replace(/\s*\(.*\)\s*$/, "")))}
      <div class="pp-days"><span>Feeding days</span>${["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => `<i>${d}</i>`).join("")}</div>
      <p class="pp-small"><strong>Usual routine:</strong> ${escapeHtml(localize(routine))}</p>
      ${lines(sp.vibe === "water" ? "Lights on / off" : "Lights &amp; heat on / off")}
      ${lines(sp.vibe === "water" ? "Water change day" : "Water &amp; misting")}
      <div class="pp-note"><span>Owner's note</span><p>${escapeHtml(note) || "&nbsp;"}</p></div>
      <p class="pp-small">Wash hands after touching the pet or its tank. If something seems wrong, call the vet above.</p>
      ${foot(4)}`;
  } else {
    const val = $("ppRock").value;
    const custom = val === "custom";
    const r = custom ? null : ROCKS_DATA[Number(val)];
    const info = custom ? CUSTOM_ROCK : ROCK_INFO[r.name] || CUSTOM_ROCK;
    const rockName = custom ? ($("ppRockCustom").value.trim() || "Mystery Stone") : r.name;
    const status = custom ? "caution" : r.status;
    const statusTxt = { safe: "Aquarium safe", caution: "Use with care", unsafe: "Keep out of water" }[status];
    cover = `${brand}
      <div class="pp-photo">${photo}</div>
      <h3 class="pp-name">${escapeHtml(name || rockName)}</h3>
      <p class="pp-species">${escapeHtml(rockName)}</p>
      <dl class="pp-ids"><div><dt>Type</dt><dd>Rock / Mineral</dd></div><div><dt>Date found</dt><dd>${escapeHtml(date) || "________________"}</dd></div><div><dt>Water</dt><dd>${statusTxt}</dd></div></dl>
      <div class="pp-index"><h4>Index</h4><ol>
        <li><b>01</b> At-a-Glance Specs <span>p.2</span></li><li><b>02</b> Tips &amp; Cheat Codes <span>p.3</span></li>
        <li><b>03</b> Honest Cons &amp; Safety <span>p.3</span></li><li><b>04</b> Collector's Notes <span>p.4</span></li></ol></div>
      ${foot(1)}`;
    specs = `<h4 class="pp-h"><b>01</b> At-a-Glance Specs</h4>
      <div class="pp-badges">
        ${badge("In aquariums", statusTxt)}
        ${badge("Water effect", escapeHtml(info.water))}
        ${badge("In terrariums", escapeHtml(info.terr))}
        ${badge("Feel & hardness", escapeHtml(info.feel))}
        ${badge("Cleaning", "Scrub in hot tap water—never boil")}
        ${badge("Store label", escapeHtml(custom ? "Unknown" : r.label))}
      </div>
      <div class="pp-meters">
        <div><span>Tank safety</span>${meter({ safe: 5, caution: 3, unsafe: 1 }[status])}<em>${statusTxt}</em></div>
      </div>
      <p class="pp-small">${escapeHtml(custom ? "Not in our checker yet—treat it as unknown until you've identified it." : r.note)}</p>
      ${foot(2)}`;
    tips = `<h4 class="pp-h"><b>02</b> Tips &amp; Cheat Codes</h4>${ppList([
        "Vinegar fizz test: drip white vinegar on a scratched spot. Fizzing means it will raise pH and hardness.",
        "Scrub with hot tap water and a stiff brush—never boil (trapped air can crack or burst it).",
        escapeHtml(info.tip),
        "Smooth or filed edges protect fins, bellies and little fingers."
      ])}
      <h4 class="pp-h"><b>03</b> Honest Cons &amp; Safety</h4>${ppList([
        status === "safe" ? "Even safe rocks can hide sharp edges or trapped dirt—check before use." : escapeHtml(custom ? "Unknown rocks can leak metals or change water chemistry." : r.note),
        "Small stones are a choking hazard for young kids.",
        "Wash hands after handling raw minerals, especially metal ores.",
        "Never collect from parks or protected land without permission."
      ])}
      ${foot(3)}`;
    back = `<h4 class="pp-h"><b>04</b> Collector's Notes</h4>
      ${lines("Where found")}
      ${lines("Found by")}
      ${lines("Size / weight")}
      ${lines("Colour &amp; shine")}
      <div class="pp-days"><span>Fizz test</span><i>Fizz</i><i>No fizz</i><i>Not tested</i></div>
      ${lines("Display spot or tank")}
      <div class="pp-note"><span>Owner's note</span><p>${escapeHtml(note) || "&nbsp;"}</p></div>
      ${foot(4)}`;
  }
  const panels = [cover, specs, tips, back];
  $("ppBook").innerHTML = panels.map((h, i) => `<article class="pp-panel pp-p${i + 1}" aria-label="Passport page ${i + 1}">${h}</article>`).join("");
}

function setPpType(t) {
  pp.type = t;
  document.querySelectorAll('[data-pp="type"] .pill-btn').forEach((b) => { const on = b.dataset.value === t; b.classList.toggle("active", on); b.setAttribute("aria-pressed", String(on)); });
  document.querySelector(".pp-pet").classList.toggle("hidden", t !== "pet");
  document.querySelector(".pp-rock").classList.toggle("hidden", t !== "rock");
  document.querySelector(".pp-rock-custom").classList.toggle("hidden", t !== "rock" || $("ppRock").value !== "custom");
  $("ppNameLabel").textContent = t === "pet" ? "Pet's name" : "Specimen nickname";
  $("ppDateLabel").textContent = t === "pet" ? "Gotcha Day" : "Date found";
  $("ppNoteLabel").textContent = t === "pet" ? "Short note (favourite food, quirks…)" : "Short note (where you found it, story…)";
  renderPassport();
}
wirePillRow(document.querySelector('[data-pp="type"]'), setPpType);
wirePillRow(document.querySelector('[data-pp="layout"]'), (v) => { pp.layout = v; ppHint(); });
function ppHint() {
  $("ppLayoutHint").textContent = pp.layout === "fold"
    ? "Prints 2 sides of one landscape sheet. Ask the print shop for double-sided, flip on the short edge, then fold in half."
    : "Saves 4 small pages in order—best for keeping a PDF on your phone or printing at home.";
}
["ppSpecies", "ppRock", "ppName", "ppDate", "ppNote", "ppRockCustom"].forEach((id) => $(id).addEventListener("input", () => {
  if (id === "ppRock") document.querySelector(".pp-rock-custom").classList.toggle("hidden", $("ppRock").value !== "custom");
  renderPassport();
}));
$("ppPhoto").addEventListener("change", () => {
  const file = $("ppPhoto").files[0];
  if (pp.photoUrl) URL.revokeObjectURL(pp.photoUrl);
  pp.photoUrl = file && file.type.startsWith("image/") ? URL.createObjectURL(file) : "";   // local only, never uploaded
  $("ppPhotoName").textContent = file ? `${file.name} — shown here only, never uploaded.` : "No photo yet — it stays on your device.";
  renderPassport();
});
$("ppResetBtn").addEventListener("click", () => {
  $("ppForm").reset();
  if (pp.photoUrl) URL.revokeObjectURL(pp.photoUrl);
  pp.photoUrl = "";
  $("ppPhotoName").textContent = "No photo yet — it stays on your device.";
  setPpType("pet");
  toast("Cleared. Nothing was saved.");
});
$("toPassportBtn").addEventListener("click", () => {
  $("ppSpecies").value = speciesSelect.value;
  setPpType("pet");
  go("passport");
});

// Printing: page size depends on layout. Fold mode re-orders panels for a folded sheet: [4 | 1] then [2 | 3].
const ppPageStyle = document.createElement("style");
document.head.appendChild(ppPageStyle);
function preparePassportPrint() {
  if ($("view-passport").hidden) return;
  document.body.classList.add("pp-printing", pp.layout === "fold" ? "pp-fold" : "pp-pages");
  ppPageStyle.textContent = pp.layout === "fold"
    ? "@page { size: letter landscape; margin: 0.3in; }"
    : "@page { size: 5.5in 8.5in; margin: 0.3in; }";
  if (pp.layout === "fold") {
    const p = Array.from($("ppBook").children).map((el) => el.outerHTML);
    $("ppPrint").innerHTML = `<div class="pp-sheet">${p[3]}${p[0]}</div><div class="pp-sheet">${p[1]}${p[2]}</div>`;
  }
}
function cleanupPassportPrint() {
  document.body.classList.remove("pp-printing", "pp-fold", "pp-pages");
  ppPageStyle.textContent = "";
  $("ppPrint").innerHTML = "";
}
window.addEventListener("beforeprint", preparePassportPrint);
window.addEventListener("afterprint", cleanupPassportPrint);
$("ppPrintBtn").addEventListener("click", () => { preparePassportPrint(); window.print(); });


// ==========================================
// 19. COMMUNITY LAB (odd tools, findings) — forms open the visitor's own email app
// ==========================================
// The address is assembled here so it isn't sitting in the page as plain text for spam bots.
const CONTACT_EMAIL = ["hello", "minipetlab.com"].join("@");
// Contact links are filled in here (not in the HTML) so simple spam bots can't harvest the address
document.querySelectorAll(".mail-link").forEach((l) => { l.href = `mailto:${CONTACT_EMAIL}`; l.textContent = CONTACT_EMAIL; });

$("oddCards").innerHTML = ODD_TOOLS.map((t) => `
  <div class="rock-card odd-card">
    <span class="rock-status word-tag">${escapeHtml(t.tag)}</span>
    <h4>${escapeHtml(t.name)}</h4>
    <p class="odd-item">${escapeHtml(t.item)}</p>
    <p>${escapeHtml(t.use)}</p>
  </div>`).join("");

document.querySelectorAll(".cl-jump").forEach((b) => b.addEventListener("click", () => {
  const t = $(b.dataset.target);
  t.scrollIntoView({ behavior: prefersCalm() ? "auto" : "smooth", block: "start" });
  setTimeout(() => { const f = t.querySelector("input, textarea, select"); if (f && !matchMedia("(pointer: coarse)").matches) f.focus({ preventScroll: true }); }, 400);
}));

// Local-only photo preview (never uploaded)
let oddPhotoUrl = "";
$("oddPhoto").addEventListener("change", () => {
  const f = $("oddPhoto").files[0];
  if (oddPhotoUrl) URL.revokeObjectURL(oddPhotoUrl);
  oddPhotoUrl = f && f.type.startsWith("image/") ? URL.createObjectURL(f) : "";
  $("oddPreview").src = oddPhotoUrl;
  $("oddPreview").classList.toggle("hidden", !oddPhotoUrl);
});

function sendEmail(form, subject, body) {
  if (!navigator.onLine) { toast(OFFLINE_MSG); return; }
  const url = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body.slice(0, 1800))}`;
  const a = document.createElement("a");
  a.href = url; document.body.appendChild(a); a.click(); a.remove();
  // Fallback for devices with no email app set up
  let box = form.querySelector(".mail-fallback");
  if (!box) { box = document.createElement("div"); box.className = "mail-fallback"; form.appendChild(box); }
  box.innerHTML = `<p><strong>Email app didn't open?</strong> Copy your message and send it to <span class="addr"></span>.</p><button type="button" class="btn btn-ghost">Copy my message</button>`;
  box.querySelector(".addr").textContent = CONTACT_EMAIL;
  box.querySelector("button").onclick = async () => {
    try { await navigator.clipboard.writeText(`To: ${CONTACT_EMAIL}\nSubject: ${subject}\n\n${body}`); toast("Message copied."); }
    catch (e) { toast("Couldn't copy—please select and copy the text from the form."); }
  };
}
function need(id) {
  const el = $(id);
  if (el.value.trim()) return true;
  el.focus(); toast("Please fill in this field first."); return false;
}
$("oddForm").addEventListener("submit", (e) => {
  e.preventDefault();
  if (!need("oddName") || !need("oddUse")) return;
  const body = [
    `Tool: ${$("oddName").value.trim()}`,
    `Household item: ${$("oddItem").value.trim() || "-"}`,
    `Pet type: ${$("oddPet").value}`,
    `How I use it: ${$("oddUse").value.trim()}`,
    "",
    $("oddPhoto").files[0] ? "(Photo attached)" : "(No photo)",
    "Sent from the Mini Pet Lab Odd Tools Lab"
  ].join("\n");
  sendEmail($("oddForm"), `Odd Tools Lab: ${$("oddName").value.trim()}`, body);
});
$("nerdForm").addEventListener("submit", (e) => {
  e.preventDefault();
  if (!need("nerdFindings")) return;
  const body = [
    `Topic: ${$("nerdTopic").value}`,
    `Findings: ${$("nerdFindings").value.trim()}`,
    `Source / how tested: ${$("nerdSource").value.trim() || "-"}`,
    `Credit: ${$("nerdContact").value.trim() || "Anonymous"}`,
    `Region setting: ${isUS() ? "USA" : "Canada"}`,
    "",
    "Sent from Mini Pet Lab: Nerd Out"
  ].join("\n");
  sendEmail($("nerdForm"), `Mini Pet Lab findings: ${$("nerdTopic").value}`, body);
});


// ==========================================
// 19b. WAVE 3: Room & Air · gap check · snakes · blackout kit · cheat sheets · gallery · cutouts
// ==========================================
const esc = escapeHtml;
const itemsHtml = (list) => list.map(([h, p]) => `<div class="think-item"><h4>${esc(h)}</h4><p>${esc(p)}</p></div>`).join("");

// ---- Room & Air check ----
const roomState = {};
$("roomQs").innerHTML = ROOM_Q.map((q, i) => `<div class="quiz-group"><p class="quiz-label" id="rq-${q.key}">${i + 1}. ${esc(q.q)}${q.type === "many" ? ' <span class="small-muted">(pick any)</span>' : ""}</p>
  <div class="pill-row" data-rq="${q.key}" data-type="${q.type}" role="group" aria-labelledby="rq-${q.key}">${q.opts.map(([v, l]) => `<button type="button" class="pill-btn" data-value="${v}" aria-pressed="false">${esc(l)}</button>`).join("")}</div></div>`).join("");
document.querySelectorAll("[data-rq]").forEach((row) => {
  const key = row.dataset.rq, many = row.dataset.type === "many";
  roomState[key] = many ? new Set() : null;
  row.querySelectorAll("button").forEach((b) => b.addEventListener("click", () => {
    const v = b.dataset.value;
    if (!many) { roomState[key] = v; row.querySelectorAll("button").forEach((x) => { const on = x === b; x.classList.toggle("active", on); x.setAttribute("aria-pressed", String(on)); }); return; }
    const set = roomState[key], exclusive = ["none", "calm", "ok"].includes(v);
    if (set.has(v)) set.delete(v); else { if (exclusive) set.clear(); else ["none", "calm", "ok"].forEach((x) => set.delete(x)); set.add(v); }
    row.querySelectorAll("button").forEach((x) => { const on = set.has(x.dataset.value); x.classList.toggle("active", on); x.setAttribute("aria-pressed", String(on)); });
  }));
});
function roomFixes() {
  const st = roomState, has = (k, v) => st[k] instanceof Set && st[k].has(v), out = [];
  const low = st.floor === "basement" || st.floor === "ground";
  if (st.radon === "never" || (st.radon === null && low)) out.push("radonTest");
  else if (st.radon === "short") out.push("radonLong");
  if (st.stuffy === "often" || st.stuffy === "some") out.push("co2");
  if (has("meters", "none") || !(st.meters.size)) out.push("meters");
  if (has("power", "noloop") || has("power", "floorbar") || has("power", "nogfci")) out.push("power");
  if (has("materials", "board")) out.push("board");
  if (has("materials", "plastic")) out.push("plastic");
  if (has("sense", "glare") || has("sense", "flicker") || has("sense", "leak")) out.push("light");
  if (has("sense", "hum")) out.push("hum");
  // Radon matters more in basements and on ground floors
  return out.map((k) => ({ k, pri: ROOM_FIX[k].pri + (k.startsWith("radon") && low ? 20 : 0) - (k.startsWith("radon") && st.floor === "upper" ? 25 : 0) })).sort((a, b) => b.pri - a.pri).map((x) => x.k);
}
function roomHtml() {
  const fixes = roomFixes(), top = fixes.slice(0, 2), more = fixes.slice(2);
  const fix = (k) => { const f = ROOM_FIX[k]; return `<div class="think-item"><h4>${esc(f.title)}</h4><p>${esc(isUS() ? f.us : f.ca)}</p></div>`; };
  const users = [...roomState.users];
  const radonLine = isUS() ? "US EPA: fix at 4 pCi/L (150 Bq/m³) or higher; consider fixing at 2–4 pCi/L." : "Health Canada: test for at least 3 months (fall or winter); fix within 1 year if above 200 Bq/m³, using a C-NRPP certified professional.";
  return `<div class="room-sheet">
    <div class="fc-head"><strong>My Room &amp; Air Check</strong><span>minipetlab.com</span></div>
    <h4 class="fc-sub">${top.length === 1 ? "Your top upgrade" : "Your top 2 upgrades"}</h4>
    ${top.length ? `<div class="think-list">${top.map(fix).join("")}</div>` : `<p>Your room looks ready. Keep testing radon every few years and air the room daily.</p>`}
    ${more.length ? `<h4 class="fc-sub">Also worth doing</h4><ul class="room-more">${more.map((k) => `<li>${esc(ROOM_FIX[k].title)}</li>`).join("")}</ul>` : ""}
    <h4 class="fc-sub">Air basics</h4>
    <ul class="room-more"><li><strong>Radon:</strong> ${esc(radonLine)}</li><li><strong>Fresh air:</strong> ${esc(isUS() ? "About 1,000 ppm CO₂ is a common sign it's time to air the room out." : "Health Canada: keep CO₂ under 1,000 ppm (24-hour average) as a sign of good ventilation.")}</li><li><strong>Plants are not air purifiers.</strong> They're good for mood, but they don't replace ventilation or radon fixes.</li></ul>
    <h4 class="fc-sub">Make it feel alive</h4><ul class="room-more">${ROOM_BIOPHILIC.slice(0, 3).map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
    ${users.length ? `<h4 class="fc-sub">For the people in this room</h4><div class="room-access">${users.map((u) => `<div class="think-item"><h4>${esc(ROOM_Q[7].opts.find(([v]) => v === u)[1])}</h4><ul>${ROOM_ACCESS[u].map((t) => `<li>${esc(t)}</li>`).join("")}</ul></div>`).join("")}</div>` : ""}
    <p class="fc-foot">Educational awareness only—not medical, building or engineering advice. Test kits and certified professionals give real answers.</p>
  </div>`;
}
function renderRoom() {
  window.roomRun = true;
  $("roomResult").innerHTML = roomHtml() + `<div class="sheet-actions no-print"><button type="button" class="btn btn-green btn-ic" id="printRoomBtn"><svg class="ic" aria-hidden="true"><use href="#i-print"/></svg> Print My Room Check</button></div>`;
  $("printRoomBtn").addEventListener("click", () => soloPrint(roomHtml()));
}
$("runRoomBtn").addEventListener("click", () => { renderRoom(); $("roomResult").scrollIntoView({ behavior: prefersCalm() ? "auto" : "smooth", block: "start" }); });

// ---- What's missing in my setup? ----
let gapType = "terrarium", gapEnergy = "steady";
const gapHave = {};
$("gapType").innerHTML = Object.entries(GAP_AUDIT).map(([k, v]) => `<button type="button" class="pill-btn${k === gapType ? " active" : ""}" data-value="${k}" aria-pressed="${k === gapType}">${esc(v.label)}</button>`).join("");
wirePillRow($("gapType"), (v) => { gapType = v; renderGapItems(); });
$("gapEnergy").innerHTML = [["low", "Low"], ["steady", "Steady"], ["active", "Lots"]].map(([k, l]) => `<button type="button" class="pill-btn${k === gapEnergy ? " active" : ""}" data-value="${k}" aria-pressed="${k === gapEnergy}">${l}</button>`).join("");
wirePillRow($("gapEnergy"), (v) => { gapEnergy = v; renderGap(); });
function renderGapItems() {
  gapHave[gapType] = gapHave[gapType] || new Set();
  $("gapItems").innerHTML = GAP_AUDIT[gapType].items.map(([name], i) => `<label class="gap-check"><input type="checkbox" data-gi="${i}"${gapHave[gapType].has(i) ? " checked" : ""}> ${esc(name)}</label>`).join("");
  $("gapItems").querySelectorAll("input").forEach((c) => c.addEventListener("change", () => { const i = +c.dataset.gi; c.checked ? gapHave[gapType].add(i) : gapHave[gapType].delete(i); renderGap(); }));
  renderGap();
}
function renderGap() {
  const items = GAP_AUDIT[gapType].items, have = gapHave[gapType];
  const score = items.reduce((t, [, w], i) => t + (have.has(i) ? w : 0), 0);
  const missing = items.map((it, i) => [...it, i]).filter((it) => !have.has(it[3])).sort((a, b) => b[1] - a[1]);
  const word = score >= 85 ? "Well set up" : score >= 55 ? "Getting there" : "Start with the top gaps";
  $("gapResult").innerHTML = `<p class="gap-score"><strong>${score}/100</strong> · ${word}</p>
    ${missing.length ? `<h5>Fix these first</h5><ol class="gap-missing">${missing.slice(0, 4).map(([n, w, fix]) => `<li><strong>${esc(n)}</strong> <span class="small-muted">(${w} pts)</span><br>${esc(fix)}</li>`).join("")}</ol>` : `<p>Nothing missing—enjoy watching it grow.</p>`}
    <p class="tip-note"><strong>Your energy:</strong> ${esc(GAP_ENERGY[gapEnergy])}</p>`;
}
renderGapItems();

// ---- Snake Reality Check ----
$("snakeCheckList").innerHTML = SNAKE_CHECK.map(([h, p, sz]) => `<div class="think-item"><h4>${esc(h)}</h4><p>${esc(p)}</p><p class="small-muted"><strong>${esc(sz)}</strong></p></div>`).join("");
$("snakeNotes").innerHTML = SNAKE_NOTES.map((n) => `<li>${esc(n)}</li>`).join("");

// ---- Winter Blackout Kit ----
const kitGroup = (sp) => (sp.vibe === "water" ? "fish_shrimp" : isHerp(sp) ? "reptiles_amphibians" : "inverts_bioactive");
const kitHtml = (k) => `<div class="kit-block"><h5>Must-have</h5><ul class="fc-check">${k.mustHave.map((m) => `<li>${esc(m)}</li>`).join("")}</ul>
  <p><strong>First move:</strong> ${esc(k.firstMove)}</p><p><strong>Restart warning:</strong> ${esc(k.restartWarning)}</p></div>`;
function renderBlackout(sp) {
  const k = WINTER_BLACKOUT_KITS[kitGroup(sp)];
  $("blackoutLabel").textContent = k.label.toLowerCase();
  $("blackoutKit").innerHTML = kitHtml(k);
}
$("breakerSheet").innerHTML = `<div class="fc-head"><strong>Winter Blackout: Breaker-Box Sheet</strong><span>minipetlab.com</span></div>
  <div class="breaker-grid">${Object.values(WINTER_BLACKOUT_KITS).map((k) => `<div class="breaker-col"><h4>${esc(k.label)}</h4>${kitHtml(k)}</div>`).join("")}
  <div class="breaker-col"><h4>Reef &amp; saltwater</h4><div class="kit-block"><p><strong>First move:</strong> Keep water moving with a battery pump and insulate the tank. Corals and clean-up crews are very sensitive to cold.</p><p><strong>Restart warning:</strong> Test ammonia and salinity before feeding again.</p></div></div></div>
  <div class="breaker-rules"><div><h5>Do</h5><ul><li>Wrap every warmer in cloth</li><li>Leave air holes in totes and coolers</li><li>Stop feeding until power and heat are back</li></ul></div>
  <div><h5>Don't</h5><ul><li>Let a heat pack touch an animal or bare glass</li><li>Seal a heat pack in an airtight box (it needs oxygen)</li><li>Use a gas stove or generator indoors</li></ul></div></div>
  <ul class="room-more">${BLACKOUT_GENERAL.map((g) => `<li>${esc(g)}</li>`).join("")}</ul>
  <div class="ff-line"><span>Exotic vet:</span><i></i></div><div class="ff-line"><span>Power outage line:</span><i></i></div>
  <p class="fc-foot">Educational info only—not veterinary advice.</p>`;

// ---- Troubleshooting cheat sheets ----
const SYS_LABEL = { aquatic: "Aquatic", terrarium: "Terrarium", reptile: "Reptile", invert: "Invert" };
function renderCheat(id) {
  const c = CHEATSHEETS.find((x) => x.id === id);
  $("cheatPick").querySelectorAll("button").forEach((b) => { const on = b.dataset.value === id; b.classList.toggle("active", on); b.setAttribute("aria-pressed", String(on)); });
  $("cheatSheet").innerHTML = `<div class="fc-head"><strong>${esc(c.title)}</strong><span>${esc(SYS_LABEL[c.system])}${c.zeroBugSafe ? " · zero-bug safe" : ""} · minipetlab.com</span></div>
    <table class="cheat-table"><thead><tr><th>Symptom</th><th>Likely cause</th><th>First safe fix</th><th>When to call a vet</th></tr></thead>
    <tbody>${c.rows.map((r) => `<tr>${r.map((x) => `<td>${esc(x)}</td>`).join("")}</tr>`).join("")}</tbody></table>
    <p class="fc-foot">Educational info only—not veterinary advice. When in doubt, call an exotic vet.</p>`;
}
$("cheatPick").innerHTML = CHEATSHEETS.map((c) => `<button type="button" class="pill-btn" data-value="${c.id}" aria-pressed="false">${esc(c.title)}</button>`).join("");
$("cheatPick").querySelectorAll("button").forEach((b) => b.addEventListener("click", () => renderCheat(b.dataset.value)));
renderCheat(CHEATSHEETS[0].id);

// ---- Infographics gallery: 13 wings, links only ----
const isRealBoard = (u) => /^https:\/\/www\.pinterest\.(com|ca)\/[^\s"'<>]+$/.test(u || "") && !/YOUR_HANDLE/i.test(u);
const isRealLink = (u) => /^https:\/\/[^\s"'<>]+$/.test(u || "") && !/YOUR_HANDLE/i.test(u);
$("gallerySelect").innerHTML = GALLERY_SERIES.map((g, i) => `<option value="${i}">${esc(g.label)}</option>`).join("");
const starterBtn = (code) => { const s = STARTER_LINKS[code]; return s ? `<button type="button" class="pill-btn starter-link" data-code="${esc(code)}">${esc(s.title)} →</button>` : ""; };
function renderGallery() {
  const g = GALLERY_SERIES[+$("gallerySelect").value];
  $("galleryLink").innerHTML = isRealBoard(g.pinterestUrl)
    ? `<a class="btn btn-green" href="${esc(g.pinterestUrl)}" target="_blank" rel="noopener">Open ${esc(g.code)} on Pinterest ↗</a>`
    : `<button type="button" class="btn" disabled aria-disabled="true">Board coming soon</button>`;
  // Only files listed in data.js are shown (never a folder scan); lazy-loaded and never cached offline.
  $("galleryHeroes").innerHTML = (g.heroes || []).map((h) => `<figure class="gallery-hero"><img src="${esc(g.heroDir + h.file)}" alt="${esc(h.alt || "")}" loading="lazy" decoding="async" width="160" height="240">${h.code && STARTER_LINKS[h.code] ? `<figcaption>${starterBtn(h.code)}</figcaption>` : ""}</figure>`).join("");
  // A listed file that hasn't been uploaded yet hides itself instead of showing a broken picture
  $("galleryHeroes").querySelectorAll("img").forEach((img) => img.addEventListener("error", () => img.closest("figure").remove(), { once: true }));
  const starters = g.starterCodes.filter((c) => STARTER_LINKS[c]);
  $("galleryStarters").innerHTML = starters.length
    ? `<p class="quiz-label">Use it on this site—no Pinterest needed:</p><div class="pill-row">${starters.map(starterBtn).join("")}</div>`
    : `<p class="small-muted">Graphics for this topic are on the way. Everything else on Mini Pet Lab works without Pinterest.</p>`;
}
function openStarter(code) {
  const s = STARTER_LINKS[code];
  if (!s) return;
  if (s.species && speciesSelect.querySelector(`option[value="${s.species}"]`)) { speciesSelect.value = s.species; renderCareSheet(); }
  go(s.go);
  setTimeout(() => {
    if (s.tab) openTab(s.tab);
    if (s.qmode) setQuizMode(s.qmode);
    if (s.cheat) renderCheat(s.cheat);
    const t = $(s.focus);
    if (!t) return;
    for (let p = t; p; p = p.parentElement) if (p.tagName === "DETAILS") p.open = true;
    t.scrollIntoView({ block: "start" });
  }, 60);
}
$("galleryBox").addEventListener("click", (e) => { const b = e.target.closest(".starter-link"); if (b) openStarter(b.dataset.code); });
$("gallerySelect").addEventListener("change", renderGallery);
renderGallery();
const socials = Object.entries(SOCIAL_LINKS).filter(([, u]) => isRealLink(u));
$("socialLinks").innerHTML = socials.length ? "Follow along: " + socials.map(([k, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${k[0].toUpperCase() + k.slice(1)} ↗</a>`).join(" · ") : "Our Pinterest, Facebook and Instagram pages are coming soon.";

// ---- Enclosure picture-card slots ----
$("cutoutGrid").innerHTML = ENCLOSURE_CUTOUTS.map((c) => `<div class="rock-card enc-card cutout-card">${c.ready ? `<img src="${esc(c.file)}" alt="" loading="lazy" decoding="async" width="300" height="200">` : `<div class="cutout-ph" aria-hidden="true">picture coming</div>`}
  <h4>${esc(c.name)}</h4><p><strong>Role:</strong> ${esc(c.role)}</p><p><strong>Needs:</strong> ${esc(c.needs)}</p><p><strong>Skip it if:</strong> ${esc(c.skip)}</p></div>`).join("");

// ==========================================
// 20. INITIAL RENDER
// ==========================================
renderCareSheet();
renderSafetyCards(PLANTS_DATA, "plantResults");
renderSafetyCards(SOIL_DATA, "soilResults");
renderSafetyCards(AIR_DATA, "airResults");
renderSafetyCards(ROCKS_DATA, "rockResults");
evaluateWater();
setDefaultsForMode();
renderWords();
ppHint();
fillCompareSelects();
applyRegion(region, false);
routeFromHash();
