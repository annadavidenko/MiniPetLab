// ==========================================================
// MiniPetLab.com — data.js  (all the facts; edit freely, no code here)
// Loaded before app.js. To add a species: copy any object in SPECIES_DATA.
//   vibe:     "water" | "jungle" | "desert" | "tiny"
//   time:     "low" | "med" | "high"
//   handling: "watch" | "hold"
//   food:     "nobugs" | "bugs" | "mice"
// ==========================================================

// ==========================================================

// ==========================================
// 1. MASTER SPECIES DATABASE
// ==========================================
const SPECIES_DATA = [
  // ---------------- AQUATIC ----------------
  {
    id: "betta",
    name: "Betta Fish",
    sci: "Betta splendens",
    category: "Aquatic",
    vibe: "water",
    time: "low",
    handling: "watch",
    food: "nobugs",
    difficulty: "Beginner",
    bylawFlag: false,
    waitNote: "Grow good bacteria first: run the filled tank 2–4 weeks before buying your fish.",
    timeline: [
      { stage: "Setup (Weeks 1–3)", text: "Fill 5+ gal tank, add tap-water drops (removes chlorine), run heater & gentle filter to grow good bacteria." },
      { stage: "Day 1 Home", text: "Float the bag 15 min, then slowly mix tank water into the bag; dim lights for the first 24 hours." },
      { stage: "Weekly Routine", text: "25% water change weekly; feed 3–4 betta pellets daily (fast 1 day/wk)." },
      { stage: "Lifespan (3–5 yrs)", text: "Keep warm (25–27°C) and peaceful; watch for torn fins or sluggishness." }
    ],
    trip1Simple: [
      "5-to-10 gallon glass aquarium with tight lid",
      "25W–50W adjustable heater + stick-on/digital thermometer",
      "Gentle sponge filter or gentle hang-on-back filter",
      "Tap-water drops (removes chlorine) + freshwater test kit",
      "Smooth gravel/sand & silk or live resting plants"
    ],
    trip1Bioactive: [
      "10-gallon glass aquarium with lid & full-spectrum LED light",
      "50W adjustable heater + digital thermometer",
      "Gentle sponge filter (safe for long fins)",
      "Aqua-soil or capped sand + easy live plants (Anubias, Java Fern, Rotala)",
      "Tap-water drops (removes chlorine) + freshwater master test kit"
    ],
    trip2: [
      "1 Betta Fish (Betta splendens) — keep solo",
      "High-protein betta pellets + occasional frozen bloodworms"
    ],
    traps: [
      "Never use bowls or unheated 1-gallon cubes.",
      "Avoid sharp plastic plants that shred long fins.",
      "Never rinse the filter sponge in tap water—swish it in old tank water instead (tap water kills the good bacteria)."
    ],
    shortcuts: [
      "Lots of live plants (they soak up fish waste = fewer water changes)",
      "Smart outlet timer for aquarium light ($15 CAD)",
      "Gravel siphon + dedicated 2-gallon bucket"
    ],
    prices: { simple: [110, 175], bioactive: [165, 250], shortcutAdd: [40, 75], animal: [15, 45], monthly: [8, 15] }
  },
  {
    id: "shrimp",
    name: "Cherry Shrimp Colony",
    sci: "Neocaridina davidi",
    category: "Aquatic",
    vibe: "water",
    time: "low",
    handling: "watch",
    food: "nobugs",
    difficulty: "Beginner",
    bylawFlag: false,
    waitNote: "Grow good bacteria first: run the tank 4 weeks, until a thin film of algae (shrimp food!) covers surfaces.",
    timeline: [
      { stage: "Setup (Weeks 1–4)", text: "Run a 5–10 gal planted tank until a thin film of algae grows on surfaces." },
      { stage: "Day 1 Home", text: "Very slowly mix tank water into the bag over 45–60 min; shrimp hate sudden water changes." },
      { stage: "Weekly Routine", text: "Top off evaporated water; 15% water change every 1–2 weeks." },
      { stage: "Colony Lifespan", text: "Individual shrimp live 1–2 yrs, but a healthy colony self-renews for years." }
    ],
    trip1Simple: [
      "5-to-10 gallon aquarium with lid",
      "Sponge filter (baby-shrimp safe!) + quiet air pump",
      "Tap-water drops (removes chlorine) + water test kit with hardness tests",
      "Dark sand substrate + Java Moss & driftwood"
    ],
    trip1Bioactive: [
      "10-gallon rimless or standard tank + plant LED light",
      "Sponge filter + quiet air pump",
      "Inert sand + dense moss, stem plants & Indian Almond leaves",
      "Tap-water drops (removes chlorine) + liquid test kit"
    ],
    trip2: [
      "6–10 Red Cherry Shrimp (Neocaridina davidi)",
      "Sinking shrimp pellets & blanched veggies (zucchini/spinach)"
    ],
    traps: [
      "Avoid copper-based fish meds or plant fertilizers (fatal to shrimp).",
      "Do not use strong hang-on-back intakes without a sponge guard.",
      "Avoid giant water changes—stability beats perfection."
    ],
    shortcuts: [
      "Dense live moss & floating plants for natural food and filtration",
      "Smart timer on LED light ($15 CAD)"
    ],
    prices: { simple: [95, 150], bioactive: [145, 220], shortcutAdd: [35, 65], animal: [30, 60], monthly: [5, 10] }
  },
  {
    id: "whitecloud",
    name: "White Cloud Mountain Minnows",
    sci: "Tanichthys albonubes",
    category: "Aquatic",
    vibe: "water",
    time: "low",
    handling: "watch",
    food: "nobugs",
    difficulty: "Kid-Easy",
    bylawFlag: false,
    waitNote: "Grow good bacteria first: run the filled tank 3–4 weeks before adding your school.",
    timeline: [
      { stage: "Setup (Weeks 1–4)", text: "Fill 10+ gal tank, add tap-water drops, run the filter to grow good bacteria. Cool-water fish—most homes need no heater." },
      { stage: "Day 1 Home", text: "Slowly mix tank water into the bag over 30 min; lights off for the evening so the school settles." },
      { stage: "Weekly Routine", text: "25% water change; a small pinch of micro-pellets or flakes 1–2× daily." },
      { stage: "Lifespan (3–5 yrs)", text: "Happiest at 16–22°C in a school of 6+; they colour up beautifully with plants." }
    ],
    trip1Simple: [
      "10-gallon (or larger) aquarium with lid (they can jump)",
      "Gentle sponge or hang-on-back filter rated for 10–20 gal",
      "Digital thermometer (heater only if your room drops below 16°C)",
      "Tap-water drops (removes chlorine) + freshwater test kit",
      "Sand or gravel + hardy plants (Java Fern, Anubias, moss)"
    ],
    trip1Bioactive: [
      "10–20 gallon aquarium with lid + plant LED light",
      "Aqua-soil or capped sand + stem plants, moss & floating plants",
      "Gentle sponge or hang-on-back filter",
      "Digital thermometer + tap-water drops (removes chlorine) + liquid test kit"
    ],
    trip2: [
      "6–10 White Cloud Mountain Minnows (Tanichthys albonubes)",
      "Micro-pellets or flakes + occasional frozen daphnia/brine shrimp"
    ],
    traps: [
      "Never keep fewer than 6—alone they hide and stress.",
      "Don't mix with warm-water fish like bettas (26°C+ is too hot for them).",
      "Never release aquarium fish into local ponds, lakes or creeks."
    ],
    shortcuts: [
      "Dense live plants + floating plants (fewer water changes)",
      "Smart timer on LED light ($15 CAD)"
    ],
    prices: { simple: [100, 160], bioactive: [150, 230], shortcutAdd: [30, 60], animal: [20, 45], monthly: [5, 10] }
  },
  {
    id: "platy",
    name: "Platy Group",
    sci: "Xiphophorus maculatus",
    category: "Aquatic",
    vibe: "water",
    time: "low",
    handling: "watch",
    food: "nobugs",
    difficulty: "Beginner",
    bylawFlag: false,
    waitNote: "Grow good bacteria first (3–4 weeks)—and decide now where future babies will go.",
    timeline: [
      { stage: "Setup (Weeks 1–4)", text: "Run a 20 gal tank with heater at 22–26°C to grow good bacteria. Hard tap water (common across much of Canada and the US) suits platies well." },
      { stage: "Day 1 Home", text: "Float the bag, slowly mix tank water in, lights dim. Expect hiding for a day." },
      { stage: "Weekly Routine", text: "25% water change; feed flakes + veggie flakes once or twice daily—only what they eat in 1 minute." },
      { stage: "Lifespan (3–4 yrs)", text: "Livebearers: mixed groups make babies often. Plants give fry cover; many stores take extras." }
    ],
    trip1Simple: [
      "20-gallon aquarium with lid",
      "100W adjustable heater + digital thermometer",
      "Hang-on-back or sponge filter rated for 20–30 gal",
      "Tap-water drops (removes chlorine) + freshwater test kit",
      "Gravel/sand + plants, including floating plants for baby cover"
    ],
    trip1Bioactive: [
      "20-gallon aquarium with lid + plant LED light",
      "100W heater + digital thermometer",
      "Aqua-soil or capped sand + stem plants, Java Fern & floaters",
      "Filter rated for 20–30 gal + tap-water drops (removes chlorine) + liquid test kit"
    ],
    trip2: [
      "3–5 Platies: all males, OR 1 male to 2–3 females",
      "Quality flakes + spirulina/veggie flakes, blanched peas as a treat"
    ],
    traps: [
      "One male with one female—he'll chase her nonstop.",
      "Buying a mixed group with no plan for babies.",
      "Overfeeding—uneaten food fouls water fast."
    ],
    shortcuts: [
      "Lots of floating plants (babies hide, plants soak up waste)",
      "Smart timer on light + automatic fish feeder for weekends ($25–$40 CAD)"
    ],
    prices: { simple: [170, 260], bioactive: [230, 340], shortcutAdd: [40, 75], animal: [15, 40], monthly: [8, 15] }
  },
  {
    id: "corydoras",
    name: "Panda Corydoras",
    sci: "Corydoras panda",
    category: "Aquatic",
    vibe: "water",
    time: "low",
    handling: "watch",
    food: "nobugs",
    difficulty: "Beginner",
    bylawFlag: false,
    waitNote: "Grow good bacteria first (4 weeks)—corys get sick in a brand-new tank.",
    timeline: [
      { stage: "Setup (Weeks 1–4)", text: "Run a 20 gal long tank with soft sand and heater at 22–25°C to grow good bacteria." },
      { stage: "Day 1 Home", text: "Slowly mix tank water into the bag over 45 min; they'll huddle together at first." },
      { stage: "Weekly Routine", text: "25% water change; drop sinking wafers after lights-out so they get their share." },
      { stage: "Lifespan (5–10 yrs)", text: "Playful bottom-dwellers that 'wink' and dart to the surface for air—totally normal." }
    ],
    trip1Simple: [
      "20-gallon LONG aquarium (floor space matters more than height)",
      "100W adjustable heater + digital thermometer",
      "Filter rated for 20–30 gal",
      "Smooth sand (protects their whisker-like barbels)",
      "Tap-water drops (removes chlorine) + test kit + driftwood & leaf litter"
    ],
    trip1Bioactive: [
      "20-gallon long aquarium + plant LED",
      "Fine sand + low-light plants (Anubias, Java Fern, Crypts)",
      "100W heater + filter rated for 20–30 gal",
      "Indian Almond leaves + tap-water drops (removes chlorine) + liquid test kit"
    ],
    trip2: [
      "6+ Panda Corydoras (they need a group)",
      "Sinking pellets/wafers + frozen bloodworms as a treat"
    ],
    traps: [
      "Sharp gravel wears down their barbels.",
      "Keeping just 1–2—they're shy and stressed without a group.",
      "Many fish meds and aquarium salt are too harsh for corys—ask before dosing."
    ],
    shortcuts: [
      "Live plants + leaf litter for natural grazing",
      "Smart timer on light ($15 CAD)"
    ],
    prices: { simple: [180, 270], bioactive: [240, 350], shortcutAdd: [35, 65], animal: [40, 80], monthly: [8, 15] }
  },

  // ---------------- AMPHIBIANS ----------------
  {
    id: "axolotl",
    legalNote: "Banned in some states and provinces. Check your wildlife agency before buying.",
    name: "Axolotl",
    sci: "Ambystoma mexicanum",
    category: "Amphibian",
    vibe: "water",
    time: "med",
    handling: "watch",
    food: "bugs",
    difficulty: "Intermediate",
    bylawFlag: true,
    waitNote: "Grow good bacteria first (4–6 weeks) AND confirm the room stays 16–20°C before buying.",
    timeline: [
      { stage: "Setup (Weeks 1–6)", text: "Run a 20 gal long tank with NO heater to grow good bacteria. Check room temp in summer—above 22°C is dangerous." },
      { stage: "Day 1 Home", text: "Dim, cool, and quiet. No handling—their skin is very delicate." },
      { stage: "Weekly Routine", text: "20–30% water change; feed adults 2–3×/wk, juveniles daily; remove leftovers." },
      { stage: "Lifespan (10–15 yrs)", text: "Summer heat is the #1 risk: plan a fan, cool basement spot, or chiller." }
    ],
    trip1Simple: [
      "20-gallon LONG aquarium with lid (30+ gal for two)",
      "Gentle sponge filter (low flow—they hate current)",
      "Fine sand or bare bottom—NO gravel",
      "Digital thermometer + clip-on aquarium fan for summer",
      "Tap-water drops (removes chlorine) + test kit + 2 hides, low light"
    ],
    trip1Bioactive: [
      "29–40 gallon aquarium with lid + low-output LED",
      "Fine sand + low-light plants (Anubias, Java Fern, moss balls)",
      "Gentle sponge filter + digital thermometer",
      "Clip-on fan or aquarium chiller + tap-water drops (removes chlorine) + test kit"
    ],
    trip2: [
      "1 Axolotl (Ambystoma mexicanum) — no fish tankmates",
      "Earthworms/nightcrawlers + sinking axolotl pellets"
    ],
    traps: [
      "Gravel or pebbles small enough to swallow (causes blockages).",
      "Heaters or warm rooms—keep 16–20°C.",
      "Handling or fish tankmates—axolotls are watch-only and live alone or with axolotls."
    ],
    shortcuts: [
      "Aquarium chiller for hot summers ($300+ CAD) — or a $25 clip-on fan",
      "Dense low-light plants + extra sponge filter for stability"
    ],
    ageNote: {
      juvenile: "Juveniles under ~10 cm (4\") can nip each other's gills and limbs—house separately and feed daily.",
      adult: "Adults eat 2–3 times a week. Keep groups the same size so nobody becomes a snack."
    },
    prices: { simple: [200, 320], bioactive: [300, 450], shortcutAdd: [30, 400], animal: [40, 90], monthly: [10, 20] }
  },
  {
    id: "pacman",
    name: "Pacman Frog",
    sci: "Ceratophrys cranwelli",
    category: "Amphibian",
    vibe: "jungle",
    time: "low",
    handling: "watch",
    food: "bugs",
    difficulty: "Beginner",
    bylawFlag: true,
    waitNote: "Run the enclosure 48 hours: 24–27°C and 60–80% humidity before your frog comes home.",
    timeline: [
      { stage: "Setup (48+ hrs)", text: "Deep, moist substrate (3–4\") for burrowing; side heat mat on a thermostat." },
      { stage: "Day 1–7", text: "Let it bury and settle. Offer the first meal after 3–5 days." },
      { stage: "Weekly Routine", text: "Fresh water dish daily (tap water + chlorine-remover drops); spot-clean; feed adults every 3–5 days." },
      { stage: "Lifespan (10–15 yrs)", text: "A round, sit-and-wait 'living art' frog—very little space or time needed." }
    ],
    trip1Simple: [
      "10-gallon (juvenile) / 20-gallon long (adult) terrarium with lid",
      "Heat mat on the side + thermostat (24–27°C)",
      "Coco fiber or organic topsoil, 3–4\" deep (no gravel)",
      "Shallow water dish + tap-water drops (removes chlorine)",
      "Digital thermometer/hygrometer + mist bottle + moss & plants"
    ],
    trip1Bioactive: [
      "20-gallon long terrarium with lid",
      "LECA drainage + mesh barrier + tropical bioactive soil (4\")",
      "Low-output plant LED + Pothos/Fittonia + Springtails",
      "Heat mat + thermostat + shallow water dish + digital gauges"
    ],
    trip2: [
      "1 Pacman Frog (Ceratophrys cranwelli) — always solo",
      "Well-fed crickets, dubia roaches or nightcrawlers + calcium powder with D3"
    ],
    traps: [
      "Never house two together—they eat each other.",
      "Feeding mice regularly leads to obesity and organ damage.",
      "Handling with lotion, soap or sanitizer on your hands—their skin absorbs it."
    ],
    shortcuts: [
      "Bioactive clean-up crew (Springtails) breaks down waste",
      "Smart plug timer for lights ($15 CAD)"
    ],
    ageNote: {
      juvenile: "Juveniles eat every 1–2 days and grow fast—start in a 10 gal, move to 20 gal long within a year.",
      adult: "Adults eat every 3–5 days. Round is fine; very wide and sluggish means cut back."
    },
    prices: { simple: [130, 210], bioactive: [190, 290], shortcutAdd: [30, 70], animal: [40, 90], monthly: [10, 18] }
  },
  {
    id: "whites",
    name: "White's Tree Frog",
    sci: "Ranoides (Litoria) caerulea",
    category: "Amphibian",
    vibe: "jungle",
    time: "low",
    handling: "watch",
    food: "bugs",
    difficulty: "Beginner",
    bylawFlag: true,
    waitNote: "Run lights, heat and misting 48 hours: about 29°C basking spot, 22–26°C elsewhere.",
    timeline: [
      { stage: "Setup (48+ hrs)", text: "Vertical terrarium with low UVB, gentle heat on a thermostat, and big branches." },
      { stage: "Day 1–14", text: "Hands-off settling. Offer a few dusted insects every 2–3 days." },
      { stage: "Weekly Routine", text: "Fresh water bowl daily (tap water + chlorine-remover drops); light misting; feed adults 2–3×/wk." },
      { stage: "Lifespan (15–20 yrs)", text: "Chubby, sleepy, smiling frogs that wake up at night to hunt." }
    ],
    trip1Simple: [
      "Vertical glass terrarium 18×18×24\" (1–2 adults)",
      "Low-output linear UVB + low-watt heat bulb on a thermostat",
      "Coco fiber / topsoil substrate + large shallow water bowl",
      "Thick branches, cork rounds & plants",
      "Digital thermometer/hygrometer + mist bottle"
    ],
    trip1Bioactive: [
      "18×18×24\" (or taller) front-opening terrarium",
      "LECA + mesh + tropical bioactive soil + leaf litter",
      "Low-output UVB + plant LED + heat bulb on thermostat",
      "Pothos, Bromeliads + Springtails & Dwarf Isopods"
    ],
    trip2: [
      "1–2 White's Tree Frogs (similar size if two)",
      "Well-fed crickets or dubia roaches + calcium & vitamin powders"
    ],
    traps: [
      "Overfeeding—fat ridges over the eyes mean too much food.",
      "Untreated tap water in the bowl or mist bottle.",
      "Frequent handling—watch-only, and always wet, clean, product-free hands if you must."
    ],
    shortcuts: [
      "Automatic mister on a timer ($90–$140 CAD)",
      "Bioactive clean-up crew + smart plug timers ($15 CAD)"
    ],
    prices: { simple: [220, 330], bioactive: [300, 450], shortcutAdd: [100, 170], animal: [50, 100], monthly: [12, 22] }
  },

  // ---------------- REPTILES ----------------
  {
    id: "crestie",
    name: "Crested Gecko",
    sci: "Correlophus ciliatus",
    category: "Reptile",
    vibe: "jungle",
    time: "low",
    handling: "hold",
    food: "nobugs",
    difficulty: "Beginner",
    bylawFlag: true,
    waitNote: "Run enclosure & check temps/humidity for 48 hours before bringing gecko home.",
    timeline: [
      { stage: "Setup (48+ hrs)", text: "Assemble vertical glass terrarium, test temps (21–24°C) & nightly misting." },
      { stage: "Day 1–14", text: "Hands-off settling period! Offer powdered diet every 1–2 days." },
      { stage: "Weekly Routine", text: "Mist nightly to 70–80% (let dry to 50% by day); swap food every 48 hrs." },
      { stage: "Lifespan (15–20 yrs)", text: "Upgrade juvenile to 18×18×36\" vertical adult home; gentle evening handling." }
    ],
    trip1Simple: [
      "Vertical front-opening mesh-top terrarium (12×12×18\" juvenile / 18×18×36\" adult)",
      "Digital thermometer/hygrometer + misting spray bottle",
      "Magnetic feeding ledge + paper towel or coco-fiber substrate",
      "Lots of climbing vines, cork rounds & leafy coverage (70%+ cover)"
    ],
    trip1Bioactive: [
      "18×18×36\" front-opening glass terrarium",
      "LECA drainage balls + mesh barrier + bioactive tropical soil",
      "Full-spectrum plant LED + low-level UVB linear bar",
      "Live tropical plants (Pothos, Bromeliads) + Springtails & Dwarf Isopods",
      "Digital thermometer/hygrometer + magnetic feeding ledge"
    ],
    trip2: [
      "1 Crested Gecko (Correlophus ciliatus)",
      "Complete powdered Crested Gecko Diet (just mix with water)"
    ],
    traps: [
      "Never overheat—temps above 27°C can be fatal.",
      "Don't buy a horizontal aquarium; they need vertical climbing height.",
      "Avoid analog stick-on dial gauges (often wildly inaccurate)."
    ],
    shortcuts: [
      "Automatic misting system on a timer ($90–$140 CAD)",
      "Bioactive Clean-Up Crew to break down waste naturally",
      "Smart plug timer for lights ($15 CAD)"
    ],
    ageNote: {
      juvenile: "Juveniles find food more easily in the smaller 12×12×18\". Move up to 18×18×36\" around 15–20 g (about ¾ oz).",
      adult: "Adults go straight into the 18×18×36\". Handle in short sessions low over a bed or couch—they jump."
    },
    prices: { simple: [180, 270], bioactive: [280, 420], shortcutAdd: [110, 180], animal: [90, 220], monthly: [12, 22] }
  },
  {
    id: "leopard",
    name: "Leopard Gecko",
    sci: "Eublepharis macularius",
    category: "Reptile",
    vibe: "desert",
    time: "med",
    handling: "hold",
    food: "bugs",
    difficulty: "Beginner",
    bylawFlag: true,
    waitNote: "Dial in your thermostat & basking surface temp for 48 hours first.",
    timeline: [
      { stage: "Setup (48+ hrs)", text: "Set warm side (31–33°C surface) & cool side (22–24°C) on a dimming thermostat." },
      { stage: "Day 1–14", text: "Let gecko explore 3 hides (warm, cool, humid) with minimal handling." },
      { stage: "Weekly Routine", text: "Feed dusted live insects 2–3×/wk (adults), refresh water & humid hide." },
      { stage: "Lifespan (15–20+ yrs)", text: "Calm, curious evening companion; clean waste corner weekly." }
    ],
    trip1Simple: [
      "36×18×18\" (40-gallon breeder) front-opening terrarium",
      "Overhead halogen heat bulb + dimming thermostat (essential!)",
      "Linear low-output UVB light + infrared temp gun",
      "3 hides (warm, cool, moist shed hide) + shallow water dish",
      "Paper towel (for quarantine) or 70/30 topsoil & play sand mix"
    ],
    trip1Bioactive: [
      "36×18×18\" front-opening arid terrarium",
      "70% organic topsoil + 30% washed play sand + leaf litter",
      "Halogen heat + dimming thermostat + linear UVB + plant LED",
      "Arid succulents (Aloe, Haworthia) + Powder Orange Isopods",
      "3 hides (warm, cool, humid) + digital gauges"
    ],
    trip2: [
      "1 Leopard Gecko (Eublepharis macularius)",
      "Live crickets, mealworms, or discoid/dubia alternatives + Calcium & Multivitamin"
    ],
    traps: [
      "Never use electric heat rocks or red night bulbs.",
      "Never use calcium sand—swallowed sand can block their gut.",
      "Always plug every heat source into a thermostat."
    ],
    shortcuts: [
      "Dimming thermostat + smart plug timer for day/night lights",
      "Arid bioactive setup so waste breaks down in the soil"
    ],
    ageNote: {
      juvenile: "Juveniles eat small dusted insects daily or every other day. Weigh monthly to track growth.",
      adult: "Adults eat 2–3 times a week. A plump tail is a healthy fat store."
    },
    prices: { simple: [260, 390], bioactive: [350, 500], shortcutAdd: [90, 150], animal: [70, 180], monthly: [18, 30] }
  },
  {
    id: "bearded",
    name: "Bearded Dragon",
    sci: "Pogona vitticeps",
    category: "Reptile",
    vibe: "desert",
    time: "high",
    handling: "hold",
    food: "bugs",
    difficulty: "Beginner+",
    bylawFlag: true,
    waitNote: "Set up the full 4×2×2 ft home and dial in basking temps for 48 hours first.",
    timeline: [
      { stage: "Setup (48+ hrs)", text: "Basking surface 38–43°C, cool end 24–29°C, strong UVB tube over 2/3 of the length." },
      { stage: "Day 1–7", text: "Short, calm days. Offer food daily; let it explore before handling." },
      { stage: "Daily/Weekly", text: "Fresh greens daily, insects (babies daily, adults 2–3×/wk), spot-clean, mist greens for water." },
      { stage: "Lifespan (10–15 yrs)", text: "Social, curious, and loves daytime hangouts—big commitment, big personality." }
    ],
    trip1Simple: [
      "4×2×2 ft (120×60×60 cm) front-opening enclosure",
      "T5 HO 10–12% UVB tube (half to 2/3 enclosure length) + reflector",
      "Halogen basking bulb(s) + dimming thermostat + infrared temp gun",
      "Basking platform/flat rock, 2 hides, digital thermometer",
      "Solid substrate (tile or paper) or 70/30 topsoil–sand mix"
    ],
    trip1Bioactive: [
      "4×2×2 ft front-opening enclosure",
      "Arid bioactive mix 4–6\" deep + leaf litter",
      "T5 HO UVB + halogen + dimming thermostat + plant LED",
      "Hardy arid plants + Powder Orange Isopods + stacked basking slate"
    ],
    trip2: [
      "1 Bearded Dragon (Pogona vitticeps) — never house two together",
      "Live insects (dubia, crickets, black soldier fly larvae) + daily fresh greens (collards, dandelion, squash) + calcium & multivitamin"
    ],
    traps: [
      "40-gallon 'starter kits'—they outgrow them in months.",
      "Coil/compact UVB bulbs—too weak for a desert basker.",
      "Lettuce or spinach as the main greens—poor nutrition."
    ],
    shortcuts: [
      "Dimming thermostat + smart plug timers for heat & UVB",
      "Arid bioactive substrate so waste breaks down"
    ],
    ageNote: {
      juvenile: "Babies eat insects 2–3× a day (about 70% insects, 30% greens). Start in the 4×2×2 so you never upgrade.",
      adult: "Adults eat mostly greens (about 80%) with insects 2–3× a week."
    },
    prices: { simple: [550, 850], bioactive: [700, 1050], shortcutAdd: [60, 120], animal: [80, 250], monthly: [40, 70] }
  },
  {
    id: "blueskink",
    name: "Blue-Tongued Skink",
    sci: "Tiliqua scincoides intermedia",
    category: "Reptile",
    vibe: "desert",
    time: "med",
    handling: "hold",
    food: "nobugs",
    difficulty: "Beginner",
    bylawFlag: true,
    waitNote: "Dial in a 40°C basking surface and cool end for 48 hours first.",
    timeline: [
      { stage: "Setup (48+ hrs)", text: "Basking surface 38–43°C, cool end 24–27°C, humidity 40–60%, UVB tube." },
      { stage: "Day 1–14", text: "Lots of hiding and burrowing. Offer food every 2–3 days; handle later." },
      { stage: "Weekly Routine", text: "Adults eat 2–3×/wk; fresh water daily; spot-clean; deep-clean monthly." },
      { stage: "Lifespan (15–20+ yrs)", text: "Calm, dog-like personalities that often enjoy gentle handling." }
    ],
    trip1Simple: [
      "4×2×2 ft (120×60×60 cm) front-opening enclosure (floor space > height)",
      "Halogen basking bulb + dimming thermostat + infrared temp gun",
      "T5 HO 5–6% UVB tube + reflector",
      "Burrowing substrate 4–6\" deep (70/30 topsoil–sand or cypress mulch)",
      "2 hides + heavy shallow water bowl + digital gauges"
    ],
    trip1Bioactive: [
      "4×2×2 ft front-opening enclosure",
      "Deep semi-arid bioactive mix + leaf litter",
      "Halogen + thermostat + T5 HO UVB + plant LED",
      "Hardy plants + Isopods + cork and flat-rock hides"
    ],
    trip2: [
      "1 Northern Blue-Tongued Skink (keep solo)",
      "Omnivore mix: about 50% veggies & greens, 40% protein (cooked lean meat, eggs, quality wet pet food, snails), 10% fruit + calcium"
    ],
    traps: [
      "Tall, climbing-style enclosures—they're ground dwellers.",
      "One-food diets (just mealworms or just dog food).",
      "Skipping the thermostat on basking bulbs."
    ],
    shortcuts: [
      "Dimming thermostat + smart plug timers",
      "Semi-arid bioactive so waste breaks down in the soil"
    ],
    ageNote: {
      juvenile: "Juveniles eat almost daily and grow quickly; a 3×2 ft enclosure works for the first year.",
      adult: "Adults eat 2–3 times a week. Watch body weight—skinks get chunky easily."
    },
    prices: { simple: [550, 820], bioactive: [700, 1000], shortcutAdd: [60, 120], animal: [250, 500], monthly: [25, 45] }
  },
  {
    id: "cornsnake",
    name: "Corn Snake",
    sci: "Pantherophis guttatus",
    category: "Reptile",
    vibe: "desert",
    time: "low",
    handling: "hold",
    food: "mice",
    difficulty: "Beginner",
    bylawFlag: true,
    waitNote: "Escape-proof every lid clip & test thermostat temps for 48 hours first.",
    timeline: [
      { stage: "Setup (48+ hrs)", text: "Lock down lid clips, verify 29–30°C warm spot & 22–24°C cool side." },
      { stage: "Day 1–7", text: "Leave completely alone for 1 week before first frozen-thawed meal." },
      { stage: "Weekly Routine", text: "Feed 1 appropriately sized thawed mouse every 7–14 days; fresh water." },
      { stage: "Lifespan (15–20 yrs)", text: "Adults need a 4×2×2 ft enclosure; gentle, slow-moving handler." }
    ],
    trip1Simple: [
      "Escape-proof terrarium (20-gal long juvenile → 4×2×2 ft adult)",
      "Overhead halogen bulb or ceramic heat-projector bulb + dimming thermostat",
      "2 snug identical hides (warm & cool) + large heavy water bowl",
      "Aspen or coco-husk bedding + climbing branches & fake foliage"
    ],
    trip1Bioactive: [
      "4×2×2 ft front-opening bioactive enclosure (adults)",
      "Drainage layer + organic topsoil/sand/bark bioactive mix + leaf litter",
      "Caged heat-projector bulb + dimming thermostat + plant LED",
      "Hardy live plants (Pothos, Snake Plant) + Isopods & Springtails"
    ],
    trip2: [
      "1 Captive-Bred Corn Snake (Pantherophis guttatus)",
      "Frozen-thawed mice (sized slightly wider than snake's widest point) + feeding tongs"
    ],
    traps: [
      "Never handle for 48 hours after feeding (causes regurgitation).",
      "Never use sticky tape or Velcro inside a snake tank.",
      "Always check local rules—some cities, provinces and states restrict all snakes."
    ],
    shortcuts: [
      "Weekly/bi-weekly feeding already saves hours vs. daily bug eaters",
      "Dimming thermostat + outlet timer for effortless automation"
    ],
    ageNote: {
      juvenile: "Hatchlings eat one pinkie mouse every 5–7 days in a smaller 20 gal long.",
      adult: "Adults eat one adult mouse every 10–14 days and need the full 4×2×2 ft."
    },
    prices: { simple: [240, 380], bioactive: [420, 620], shortcutAdd: [85, 140], animal: [90, 220], monthly: [12, 22] }
  },
  {
    id: "ballpython",
    name: "Ball Python",
    sci: "Python regius",
    category: "Reptile",
    vibe: "jungle",
    time: "low",
    handling: "hold",
    food: "mice",
    difficulty: "Beginner",
    bylawFlag: true,
    waitNote: "Check your city bylaw first, then run temps & humidity (60–80%) for 48 hours.",
    timeline: [
      { stage: "Setup (48+ hrs)", text: "Warm spot 31–33°C, cool side 24–27°C, humidity 60–80% on a thermostat." },
      { stage: "Day 1–7", text: "Leave alone for a week, then offer a frozen-thawed meal." },
      { stage: "Weekly Routine", text: "Fresh water; spot-clean. Feed juveniles every 7–10 days, adults every 2–4 weeks." },
      { stage: "Lifespan (20–30+ yrs)", text: "Gentle, shy snakes. Skipping meals in winter is common if weight holds." }
    ],
    trip1Simple: [
      "Escape-proof front-opening enclosure (3×1.5×1.5 ft juvenile → 4×2×2 ft adult)",
      "Heat-projector bulb or ceiling heat panel + thermostat",
      "2 snug hides (warm & cool) + heavy water bowl big enough to soak",
      "Cypress mulch or coco husk (holds humidity) + digital thermometer/hygrometer",
      "Lots of clutter: fake plants, branches, cork"
    ],
    trip1Bioactive: [
      "4×2×2 ft PVC or glass front-opening enclosure",
      "LECA drainage + tropical bioactive mix + leaf litter",
      "Heat-projector bulb or ceiling heat panel + thermostat + plant LED",
      "Pothos & hardy plants + Isopods & Springtails"
    ],
    trip2: [
      "1 Captive-Bred Ball Python (Python regius)",
      "Frozen-thawed rats or mice (about as wide as the snake's widest point) + feeding tongs"
    ],
    traps: [
      "All-mesh tops lose humidity fast in dry winter homes—cover most of the top.",
      "Feeding live prey (rodents can bite and injure snakes).",
      "Panicking over winter fasting—weigh monthly instead."
    ],
    shortcuts: [
      "Thermostat + humidity-holding PVC enclosure (less misting)",
      "Bioactive clean-up crew"
    ],
    ageNote: {
      juvenile: "Juveniles eat every 7–10 days. Too much open space stresses them—add clutter and hides.",
      adult: "Adults eat every 2–4 weeks and need the full 4×2×2 ft."
    },
    prices: { simple: [350, 550], bioactive: [500, 750], shortcutAdd: [80, 140], animal: [80, 300], monthly: [12, 25] }
  },

  // ---------------- INVERTEBRATES ----------------
  {
    id: "isopods",
    name: "Dairy Cow Isopods",
    sci: "Porcellio laevis",
    category: "Invertebrate",
    vibe: "tiny",
    time: "low",
    handling: "watch",
    food: "nobugs",
    difficulty: "Kid-Easy",
    bylawFlag: false,
    waitNote: "Ready the same day! Just moisten one side of the moss & soil.",
    timeline: [
      { stage: "Setup (15 min)", text: "Layer soil, leaf litter, cork bark, and damp moss on one end only." },
      { stage: "Day 1 Home", text: "Gently tip colony onto leaf litter; they'll hide under cork right away." },
      { stage: "Weekly Routine", text: "Mist the damp moss side once a week; drop in fish flakes or veggie scraps." },
      { stage: "Colony Lifespan", text: "Multiplies fast into a lively miniature forest-floor ecosystem!" }
    ],
    trip1Simple: [
      "6-to-12 quart clear ventilated bin or desktop glass terrarium",
      "Organic topsoil / coco-fiber mix + dried hardwood leaf litter",
      "Sphagnum moss (keep on ONE side only for moisture gradient)",
      "Cork bark flat (hiding spot) + cuttlebone (calcium)"
    ],
    trip1Bioactive: [
      "Desktop glass terrarium with ventilated lid",
      "LECA drainage + charcoal + organic forest soil + leaf litter",
      "Live pillow moss, fittonia & cork bark centerpiece",
      "Cuttlebone calcium source + misting bottle"
    ],
    trip2: [
      "10–15 Dairy Cow Isopods (Porcellio laevis)",
      "Pinch of fish food flakes, dried shrimp, or carrot slices"
    ],
    traps: [
      "Never soak the whole bin—always keep one side dry so they can breathe.",
      "Don't use potting soil with chemical fertilizers or pesticides.",
      "Never release pet isopods outdoors."
    ],
    shortcuts: [
      "Deep leaf litter layer lets them go 7–10 days between check-ins"
    ],
    prices: { simple: [30, 55], bioactive: [65, 110], shortcutAdd: [15, 25], animal: [20, 35], monthly: [2, 5] }
  },
  {
    id: "curlyhair",
    name: "Curly Hair Tarantula",
    sci: "Tliltocatl albopilosus",
    category: "Invertebrate",
    vibe: "tiny",
    time: "low",
    handling: "watch",
    food: "bugs",
    difficulty: "Beginner",
    bylawFlag: true,
    waitNote: "Check your city bylaw (some restrict spiders). Setup takes 20 minutes—no heat lamp needed.",
    timeline: [
      { stage: "Setup (20 min)", text: "Wide, low enclosure with 3–5\" of substrate, a hide, and a water dish. Room temp 21–26°C is fine." },
      { stage: "Day 1–7", text: "Let it dig in. Offer the first insect after about a week." },
      { stage: "Weekly Routine", text: "Fill water dish; feed adults 1 insect every 7–14 days; remove leftovers within 24 hrs." },
      { stage: "Lifespan (Females 15–25 yrs)", text: "Males live much shorter. Before a molt it stops eating—that's normal." }
    ],
    trip1Simple: [
      "Wide, low terrestrial enclosure (about 3× leg span wide, no taller than 1.5× leg span)",
      "Coco fiber or organic topsoil, 3–5\" deep",
      "Cork bark hide + shallow water dish",
      "Fake plants or leaf litter for cover"
    ],
    trip1Bioactive: [
      "Wide, low glass or acrylic enclosure with ventilation",
      "Topsoil–coco mix 4–5\" + leaf litter + cork hide",
      "Small hardy plant (Pothos cutting) + Springtails",
      "Shallow water dish"
    ],
    trip2: [
      "1 Curly Hair Tarantula (sling or juvenile)",
      "Appropriately sized crickets or dubia roaches (a few at a time)"
    ],
    traps: [
      "Tall enclosures—a fall can rupture their abdomen.",
      "Leaving live crickets in during a molt (they can injure the spider).",
      "Handling—watch-only; they flick itchy hairs and can fall."
    ],
    shortcuts: [
      "Feeding just every 1–2 weeks is already a time-saver",
      "Springtails keep the substrate clean"
    ],
    ageNote: {
      juvenile: "Slings eat small prey every 4–7 days and live in a small vial-style enclosure at first.",
      adult: "Adults eat every 1–2 weeks and may fast for months before molting."
    },
    prices: { simple: [60, 110], bioactive: [80, 140], shortcutAdd: [15, 30], animal: [30, 80], monthly: [3, 6] }
  },
  // ---------------- ADDED DEC 2026 ----------------
  {
    id: "adf",
    name: "African Dwarf Frogs",
    sci: "Hymenochirus boettgeri",
    category: "Amphibian",
    vibe: "water",
    time: "low",
    handling: "watch",
    food: "nobugs",
    difficulty: "Beginner",
    bylawFlag: true,
    waitNote: "Grow good bacteria first: run the filled tank 3–4 weeks before the frogs come home.",
    timeline: [
      { stage: "Setup (Weeks 1–4)", text: "Fill a 10 gal tank no deeper than about 30 cm (12\"), add tap-water drops, run a heater and a gentle sponge filter to grow good bacteria." },
      { stage: "Day 1 Home", text: "Float the bag 15 min, slowly mix in tank water, then net the frogs in. Lights low for a day." },
      { stage: "Weekly Routine", text: "Feed 3×/wk with a turkey baster or feeding dish; 20–25% water change weekly." },
      { stage: "Lifespan (5–10 yrs)", text: "Keep 2–4 together. They float at the surface to breathe air—that's normal." }
    ],
    trip1Simple: [
      "10-gallon aquarium with a tight lid (frogs can slip out)",
      "25W–50W adjustable heater + digital thermometer",
      "Gentle sponge filter + air pump (no strong current)",
      "Tap-water drops (removes chlorine) + freshwater test kit",
      "Smooth sand or large smooth gravel + caves & silk or live plants"
    ],
    trip1Bioactive: [
      "10-gallon aquarium with lid & plant LED light",
      "50W adjustable heater + digital thermometer",
      "Gentle sponge filter + quiet air pump",
      "Sand + easy live plants (Anubias, Java Fern, floating plants) + caves",
      "Tap-water drops (removes chlorine) + liquid test kit"
    ],
    trip2: [
      "2–4 African Dwarf Frogs (Hymenochirus) — check for webbed front feet",
      "Sinking frog pellets + frozen bloodworms or brine shrimp + turkey baster"
    ],
    traps: [
      "Check the front feet: dwarf frogs have webbed front feet. Clawed frogs don't, grow much bigger and eat tankmates.",
      "Skip strong filters—a hard current blasts them around the tank.",
      "Never keep them in tiny cubes or 'frog in a box' kits."
    ],
    shortcuts: [
      "Feeding dish on the sand so food doesn't get lost",
      "Smart outlet timer for the light ($15 CAD)"
    ],
    prices: { simple: [110, 170], bioactive: [160, 240], shortcutAdd: [30, 55], animal: [20, 45], monthly: [6, 12] }
  },
  {
    id: "snails",
    name: "Nerite & Mystery Snails",
    sci: "Neritina spp. & Pomacea diffusa",
    category: "Aquatic",
    vibe: "water",
    time: "low",
    handling: "watch",
    food: "nobugs",
    difficulty: "Kid-Easy",
    bylawFlag: false,
    legalNote: "Mystery (apple) snails are restricted in some states and provinces. Check your wildlife or agriculture agency before buying.",
    waitNote: "Grow good bacteria first: run the tank 3–4 weeks so a little algae (snail food!) can grow.",
    timeline: [
      { stage: "Setup (Weeks 1–4)", text: "Run a heated 5–10 gal tank until a thin film of algae grows on the glass." },
      { stage: "Day 1 Home", text: "Mix tank water into the bag slowly over 20–30 min, then place snails right-side up." },
      { stage: "Weekly Routine", text: "Feed algae wafers or blanched veggies 2–3×/wk; 20% water change weekly; keep a cuttlebone in the tank." },
      { stage: "Lifespan (1–2 yrs)", text: "Healthy shells look smooth and glossy. Pits or white patches mean they need more calcium." }
    ],
    trip1Simple: [
      "5-to-10 gallon aquarium with a tight lid (mystery snails climb out)",
      "25W–50W adjustable heater + digital thermometer",
      "Sponge or gentle hang-on-back filter with an intake guard",
      "Tap-water drops (removes chlorine) + test kit with hardness tests",
      "Sand or smooth gravel + driftwood & a few live plants"
    ],
    trip1Bioactive: [
      "10-gallon tank with lid & plant LED light",
      "50W adjustable heater + digital thermometer",
      "Sponge filter + quiet air pump",
      "Sand + live plants (Anubias, Java Fern) + Indian Almond leaves",
      "Tap-water drops + liquid test kit with GH/KH (hardness)"
    ],
    trip2: [
      "2–3 Nerite snails and/or 1–2 Mystery snails (Pomacea diffusa)",
      "Sinking algae wafers + blanched zucchini/spinach + cuttlebone (calcium)"
    ],
    traps: [
      "Never use copper meds or copper plant fertilizer—copper kills snails.",
      "Leave a gap above the water and a tight lid: mystery snails lay eggs above the waterline and wander out.",
      "Soft water pits shells—add a cuttlebone or crushed coral."
    ],
    shortcuts: [
      "Cuttlebone floating in the tank (slow calcium)",
      "Smart outlet timer for the light ($15 CAD)"
    ],
    prices: { simple: [90, 150], bioactive: [140, 210], shortcutAdd: [25, 45], animal: [10, 30], monthly: [4, 8] }
  },
  {
    id: "dartfrog",
    name: "Dart Frog",
    sci: "Dendrobates tinctorius / auratus / leucomelas",
    category: "Amphibian",
    vibe: "jungle",
    time: "high",
    handling: "watch",
    food: "bugs",
    difficulty: "Advanced",
    bylawFlag: true,
    waitNote: "Build and plant the terrarium 3–4 weeks early AND start fruit fly cultures 2 weeks before the frogs arrive.",
    timeline: [
      { stage: "Setup (Weeks 1–4)", text: "Build a planted, bioactive glass terrarium; mist daily until plants root and springtails spread." },
      { stage: "Day 1 Home", text: "Release frogs near cover, mist, and keep lights on a normal day schedule. Leave them alone for a week." },
      { stage: "Weekly Routine", text: "Mist 1–2×/day, feed dusted fruit flies every 1–2 days, start a new fly culture weekly." },
      { stage: "Lifespan (10–15 yrs)", text: "Bold, active in daytime and beautiful—but keep the room under 27°C." }
    ],
    trip1Simple: [
      "18×18×24\" front-opening glass terrarium with mostly-glass top",
      "Drainage layer (LECA) + mesh + tropical bioactive soil + leaf litter",
      "Plant LED light + live plants (bromeliads, pothos, ferns, moss)",
      "Springtails + tropical isopods (clean-up crew)",
      "Pump mister or spray bottle + digital thermometer & hygrometer"
    ],
    trip1Bioactive: [
      "18×18×24\" front-opening glass terrarium with mostly-glass top",
      "Drainage layer (LECA) + mesh + tropical bioactive soil + leaf litter & cork",
      "Strong plant LED light + dense live plants (bromeliads, pothos, ferns, moss)",
      "Springtails + tropical isopods (clean-up crew)",
      "Automatic misting system or pump mister + digital thermometer & hygrometer"
    ],
    trip2: [
      "2 captive-bred Dart Frogs (one species per tank)",
      "Flightless fruit fly cultures + calcium & multivitamin dusts for amphibians"
    ],
    traps: [
      "Never let the room go above 27°C—dart frogs overheat fast.",
      "Don't skip fruit fly cultures: frogs need food every 1–2 days, forever.",
      "Never mix species or add other animals—stress and fighting follow."
    ],
    shortcuts: [
      "Automatic misting system on a timer",
      "Smart plug timer for the light",
      "Order backup fruit fly cultures before vacations"
    ],
    prices: { simple: [380, 550], bioactive: [450, 650], shortcutAdd: [150, 300], animal: [100, 240], monthly: [20, 35] }
  },
  // ---------- ADDED PASS 6 ----------
  {
    id: "jumper",
    name: "Jumping Spider",
    sci: "Phidippus regius (regal jumping spider)",
    category: "Invertebrate",
    vibe: "tiny",
    time: "low",
    handling: "watch",
    food: "bugs",
    difficulty: "Beginner",
    bylawFlag: true,
    waitNote: "Set up the enclosure the same day—just add a web anchor near the top and a light mist.",
    timeline: [
      { stage: "Setup (15 min)", text: "Small tall enclosure with cross-ventilation, cork or twigs to climb, and a high corner for a silk hammock." },
      { stage: "Day 1 Home", text: "Let it build a hammock; offer the first meal after 1–2 days." },
      { stage: "Weekly Routine", text: "Offer 1–2 insects every 2–4 days; mist a wall lightly 1–2× a week." },
      { stage: "Lifespan (1–2 yrs)", text: "Curious, daytime hunters that watch you back—enjoy every month." }
    ],
    trip1Simple: [
      "Small tall glass or clear enclosure (about 20×20×30 cm / 8×8×12\") with cross-ventilation",
      "Cork bark, twigs or silk plants for climbing + a high corner for a hammock",
      "Thin layer of coco-soil or paper towel on the floor",
      "Fine mist bottle + small tongs or a feeding cup"
    ],
    trip1Bioactive: [
      "Small tall glass enclosure with cross-ventilation (top + side vents)",
      "Thin bioactive soil + leaf litter + springtails",
      "Small live plant (pothos cutting or fern) + cork branch",
      "Fine mist bottle + small tongs or feeding cup"
    ],
    trip2: [
      "1 captive-bred Jumping Spider (sling or juvenile)",
      "Fruit flies for slings; small crickets, roaches or flies for adults"
    ],
    traps: [
      "Cross-ventilation matters: stale, damp air causes mold and molting trouble.",
      "Never disturb a spider sealed in its hammock—it may be molting.",
      "Remove uneaten crickets within a day; they can bite a molting spider."
    ],
    shortcuts: [
      "Keep a fruit fly culture for slings",
      "Magnetic or side-opening door so you don't wreck the top hammock"
    ],
    prices: { simple: [60, 110], bioactive: [80, 140], shortcutAdd: [20, 40], animal: [25, 60], monthly: [3, 8] }
  },
  {
    id: "garter",
    name: "Garter Snake",
    sci: "Thamnophis spp. (captive-bred)",
    category: "Reptile",
    vibe: "jungle",
    time: "med",
    handling: "hold",
    food: "bugs",
    difficulty: "Beginner",
    bylawFlag: true,
    legalNote: "Garters are native in much of North America—never take one from the wild, and check your wildlife rules. Buy captive-bred.",
    legalTag: "⚠ Check wildlife rules",
    waitNote: "Dial in the warm side (29–32°C) and cool side for 48 hours before the snake comes home.",
    timeline: [
      { stage: "Setup (48+ hrs)", text: "Warm side 29–32°C on a thermostat, cool side 21–24°C, UVB light, 3+ hides and a water dish big enough to soak." },
      { stage: "Day 1–7", text: "Hands-off settling. First meal after 5–7 days; start the handling ladder after that." },
      { stage: "Weekly Routine", text: "Feed 2–3×/wk (juveniles) or 1–2×/wk (adults): earthworms, thawed fish fillet, fish-scented pinkies, with vitamins." },
      { stage: "Lifespan (6–10 yrs)", text: "Active, curious and awake in daytime. They may musk at first—it fades with calm handling." }
    ],
    trip1Simple: [
      "36×18×18\" (40-gallon breeder) front-opening terrarium with locking lid",
      "Heat lamp or heat panel + thermostat + infrared temp gun",
      "Linear UVB light + 3+ hides (warm, cool, humid)",
      "Large, heavy water dish for soaking",
      "Paper towel (quarantine) or topsoil & play sand mix"
    ],
    trip1Bioactive: [
      "36×18×18\" front-opening terrarium with locking lid",
      "Topsoil + sand + leaf litter, live plants, cork and branches",
      "Heat + thermostat + linear UVB + plant LED",
      "Springtails + isopods (clean-up crew)",
      "3+ hides + large heavy water dish"
    ],
    trip2: [
      "1 captive-bred Garter Snake (or a same-sex group with 3+ hides each)",
      "Earthworms + thawed fish fillet (tilapia/salmon) or scented pinkies + reptile multivitamin"
    ],
    traps: [
      "Skip goldfish and rosy reds as food—they're high in thiaminase, which causes vitamin B1 deficiency.",
      "Groups: same sex only, one hide per snake plus extras, and feed them apart.",
      "Adult females: ask your vet about a gentle winter cool-down—skipping it is linked to follicle (egg) problems in some snakes."
    ],
    shortcuts: [
      "Feeding tub so group snakes eat apart",
      "Thermostat + smart plug timer for day/night lights"
    ],
    prices: { simple: [250, 380], bioactive: [330, 480], shortcutAdd: [80, 140], animal: [40, 90], monthly: [15, 25] }
  },
  {
    id: "millipede",
    name: "Millipede",
    sci: "Beginner species (e.g., Anadenobolus monilicornis)",
    category: "Invertebrate",
    vibe: "tiny",
    time: "low",
    handling: "hold",
    food: "nobugs",
    difficulty: "Kid-Easy",
    bylawFlag: false,
    waitNote: "Ready the same day—but soak and pack the rotting-wood substrate deep before they arrive.",
    timeline: [
      { stage: "Setup (30 min)", text: "Pack 10+ cm (4\"+) of moist rotting hardwood, leaf litter and soil; add cork and a cuttlebone." },
      { stage: "Day 1 Home", text: "Place them on the surface and let them burrow. Leave them alone for a week." },
      { stage: "Weekly Routine", text: "Mist to keep soil damp; add fresh leaves, rotting wood and a veggie slice; remove moldy food." },
      { stage: "Lifespan (3–7 yrs)", text: "Gentle, slow and fascinating at night. Lifespan depends on the species." }
    ],
    trip1Simple: [
      "5-to-10 gallon tank or bin with a ventilated lid",
      "Deep (10+ cm / 4\"+) mix of rotting hardwood, leaf litter and organic topsoil",
      "Cork bark + decaying hardwood chunks",
      "Cuttlebone (calcium) + mist bottle"
    ],
    trip1Bioactive: [
      "10-gallon tank with a ventilated lid",
      "Deep rotting-wood + leaf-litter + soil mix, with moss on top",
      "Springtails or dwarf white isopods (gentle clean-up crew)",
      "Cork bark, decaying wood + cuttlebone"
    ],
    trip2: [
      "2–4 captive-bred Millipedes (one species)",
      "Leaf litter + rotting hardwood (their main food) + veggie slices & fish flake treats"
    ],
    traps: [
      "Never use coco-coir alone—millipedes need rotting wood and leaf litter to eat and molt.",
      "Don't dig them up: they molt underground and are fragile then.",
      "Wash hands after handling—some release a harmless-but-staining defensive fluid."
    ],
    shortcuts: [
      "Collect and bake oak or maple leaves from a pesticide-free yard",
      "Keep a second bin of rotting wood 'brewing' for top-ups"
    ],
    prices: { simple: [60, 110], bioactive: [80, 140], shortcutAdd: [15, 30], animal: [20, 50], monthly: [3, 6] }
  }

];

// ==========================================
// 2. 5 ELEMENTS SAFETY LAB DATABASES
// ==========================================
const PLANTS_DATA = [
  { name: "Anubias & Java Fern", status: "safe", label: "Aquarium Safe (Easy)", note: "Low-light aquatic staples. Tie or glue to wood/rock—never bury the thick green stem-root in the sand or gravel." },
  { name: "Rotala & Stem Plants", status: "safe", label: "Aquarium Safe", note: "Fast-growing underwater plants that soak up fish waste and keep water cleaner." },
  { name: "Marimo Moss Balls", status: "safe", label: "Aquarium Safe", note: "Slow-growing algae spheres; shrimp love grazing on them. Squeeze gently in old tank water to clean." },
  { name: "Java Moss & Pillow Moss", status: "safe", label: "Aquarium & Terrarium Safe", note: "Java moss grows underwater; pillow/sheet moss for humid terrariums. Great shelter for shrimp and springtails." },
  { name: "Pothos (Epipremnum)", status: "safe", label: "Reptile, Frog & Tank-Top Safe", note: "Hardy vine for reptile and frog tanks, or roots-only hanging out of aquariums. Toxic to cats and dogs if chewed—keep cuttings away from them." },
  { name: "Bromeliads & Fittonia", status: "safe", label: "Tropical Terrarium Safe", note: "Non-toxic, humidity-loving plants ideal for crested geckos, dart frogs, and bioactive vivariums." },
  { name: "Snake Plant & Haworthia", status: "safe", label: "Arid Terrarium Safe", note: "Tough, low-water plants for leopard gecko and desert tanks. Snake plant is toxic to cats and dogs if chewed; Haworthia is not." },
  { name: "Lucky Bamboo (Dracaena)", status: "caution", label: "Semi-Aquatic Only", note: "Roots can stay underwater, but leaves MUST stay above the waterline or the stem will rot." },
  { name: "Peace Lily", status: "caution", label: "ROOM PLANT, NOT A TANK PICK", note: "Has the same irritating crystals in its sap as Pothos and is toxic to cats and dogs. Pothos or Bromeliads are easier, tougher tank plants." },
  { name: "Dieffenbachia (Dumb Cane)", status: "unsafe", label: "AVOID IN TERRARIUMS", note: "Very irritating sap that can swell mouths and skin if a pet or child chews it. Keep it out of tanks and out of reach." }
];

const SOIL_DATA = [
  { name: "Organic Topsoil (Fertilizer-Free)", status: "safe", label: "Bioactive Base", note: "Check the bag for ZERO manure, chemical fertilizers, or white perlite beads." },
  { name: "LECA Clay Balls", status: "safe", label: "Drainage Layer Safe", note: "Lightweight expanded clay pebbles that hold excess water under bioactive soil. Rinse dust first." },
  { name: "Coco Fiber & Orchid Bark", status: "safe", label: "Tropical Terrarium Safe", note: "Holds humidity well when mixed with soil. Avoid letting pure coco fiber go bone-dry and dusty." },
  { name: "Washed Play Sand", status: "safe", label: "Mix-In / Aquarium Safe", note: "Safe when rinsed well for aquariums or mixed 30/70 with topsoil for arid reptiles." },
  { name: "Pine & Cedar Shavings", status: "unsafe", label: "TOXIC OILS — AVOID", note: "Releases aromatic phenols that cause severe respiratory damage in reptiles and small pets." },
  { name: "Calcium Sand (\"digestible\" sand)", status: "unsafe", label: "GUT BLOCKAGE RISK", note: "Clumps like concrete when wet and tempts reptiles to eat it, which can block their gut. Skip it." },
  { name: "Standard Potting Soil", status: "unsafe", label: "AVOID (FERTILIZERS)", note: "Usually contains slow-release chemical pellets and perlite that harm amphibians, reptiles, and inverts." }
];

const AIR_DATA = [
  { name: "Scented Candles & Plug-Ins", status: "unsafe", label: "HAZARD — KEEP OUT", note: "Essential oils and fragrances settle on aquarium water and irritate reptile/amphibian lungs." },
  { name: "Teflon / Overheated Non-Stick", status: "unsafe", label: "TOXIC FUMES", note: "Overheated PTFE cookware releases fumes that are rapidly fatal to birds and harmful to small pets." },
  { name: "Aerosols & Glass Cleaners", status: "unsafe", label: "NEVER SPRAY NEAR TANKS", note: "Mist drifts into mesh tops and open aquariums. Spray onto a cloth in another room, or use plain vinegar/water." },
  { name: "Linear UVB Bulbs", status: "caution", label: "REPLACE EVERY 6–12 MO", note: "UVB bulbs still glow visible light even after UV output dies. Always mark the install date on the hood." },
  { name: "Summer Heat (Cool-Water Pets)", status: "caution", label: "WATCH ABOVE 22°C", note: "Axolotls and White Clouds struggle in hot summers. Use a fan, AC room, or cooler basement spot." },
  { name: "Thermostat on Every Heater", status: "safe", label: "ESSENTIAL SAFETY", note: "Plug every heat lamp and heat-projector bulb into a dimming/proportional thermostat to prevent overheating." },
  { name: "Power Bar & Drip Loop", icon: "icon-driploop", status: "safe", label: "WATER + POWER SAFETY", note: "Let every cord dip below the outlet so drips can't run into it, use a GFCI outlet or power bar, and unplug heaters before hands go in the water." },
  { name: "Heat Lamp Fire Safety", status: "caution", label: "KEEP CLEAR & CAGED", note: "Heat lamps sit on metal mesh, never plastic or wood, away from curtains and out of kids' reach. Use a lamp cage inside big enclosures." },
  { name: "Air Stone / Surface Agitation", status: "safe", label: "MORE OXYGEN", note: "Gentle ripples or a bubble stone keep oxygen high and stop an oily film forming on the water." }
];

const ROCKS_DATA = [
  { name: "Dragon Stone (Ohko)", status: "safe", label: "Aquarium & Terrarium Safe", note: "Inert clay stone; won't change pH. Rinse mud out of crevices well." },
  { name: "Clear / Rose / Smoky Quartz", status: "safe", label: "Aquarium & Terrarium Safe", note: "Completely inert silica (SiO2). Smooth tumbled pieces are safest for fins." },
  { name: "Amethyst & Citrine", status: "safe", label: "Aquarium & Terrarium Safe", note: "Quartz family—inert in water. Watch for sharp points around long-finned fish." },
  { name: "Lava Rock & Slate", status: "safe", label: "Aquarium & Terrarium Safe", note: "Inert and great for holding beneficial bacteria. File down sharp edges." },
  { name: "Seiryu Stone / Limestone", status: "caution", label: "Raises pH & Hardness", note: "Fizzes with vinegar. Great for hard-water fish/shrimp; avoid for soft-water tanks." },
  { name: "Malachite & Azurite", status: "unsafe", label: "TOXIC IN WATER", note: "Contains copper—fatal to fish, shrimp, and snails. Keep dry or out of tanks." },
  { name: "Pyrite (Fool's Gold) & Galena", status: "unsafe", label: "UNSAFE IN AQUARIUMS", note: "Metal sulfides leach rust, sulfur, or lead in water. Terrarium display only if dry." },
  { name: "Selenite / Gypsum", status: "unsafe", label: "DISSOLVES IN WATER", note: "Soft water-soluble mineral. Melts in aquariums and high-humidity terrariums." }
];


// ==========================================
// 2b. HOBBY DICTIONARY (jargon decoder). cat: "aquatic" | "reptile" | "bugs" | "general"
//     also: extra search words people might type
// ==========================================
const WORD_CATS = { aquatic: "Aquatic", reptile: "Reptile & Frog", bugs: "Bugs & Bioactive", general: "General" };
const WORDS = [
  // ---- Aquatic ----
  { term: "Cycling a Tank", cat: "aquatic", also: "cycle cycled nitrogen cycle new tank syndrome", means: "Growing invisible good bacteria in your filter before adding fish.", why: "Without it, fish waste turns toxic in days." },
  { term: "Dechlorinator (Water Conditioner)", cat: "aquatic", also: "tap water drops conditioner chlorine remover", means: "Liquid drops that make tap water safe for pets.", why: "Tap water has chlorine that burns fish gills and kills good bacteria." },
  { term: "Chloramine", cat: "aquatic", also: "chlorine city water", means: "A longer-lasting form of chlorine many cities add to tap water.", why: "It doesn't air out overnight—use drops that say they remove chloramine." },
  { term: "Acclimating (Drip / Float)", cat: "aquatic", also: "acclimate drip float bag", means: "Slowly mixing tank water into the store bag before releasing your pet.", why: "Sudden temperature or water changes can shock or kill fish and shrimp." },
  { term: "Filter Media", cat: "aquatic", also: "sponge ceramic rings cartridge", means: "The sponges and ceramic rings inside your filter where good bacteria live.", why: "Never rinse it in tap water or throw it all away—swish it gently in old tank water." },
  { term: "Ammonia / Nitrite / Nitrate", cat: "aquatic", also: "nh3 no2 no3 test kit waste", means: "The 3 stages of fish waste in water.", why: "Ammonia and nitrite must always be 0. Nitrate is safer, but high nitrate means it's water-change time." },
  { term: "pH", cat: "aquatic", also: "acid alkaline", means: "How acidic or basic your water is, on a 0–14 scale (7 is neutral).", why: "Steady matters more than perfect—big pH swings stress fish more than a slightly-off number." },
  { term: "Water Hardness (GH / KH)", cat: "aquatic", also: "gh kh hard soft minerals buffer", means: "How many dissolved minerals are in your water.", why: "Shrimp and snails need minerals for their shells; KH keeps pH from crashing." },
  { term: "HOB Filter", cat: "aquatic", also: "hang on back power filter", means: "A \"hang-on-back\" filter that clips onto the rim of an aquarium.", why: "Easy to clean, but strong flow can push around long-finned fish like bettas." },
  { term: "Biofilm", cat: "aquatic", also: "film slime algae", means: "A natural, thin layer of tiny microbes and algae on tank surfaces.", why: "Baby shrimp and snails graze on it like an all-you-can-eat buffet." },
  { term: "Rhizome", cat: "aquatic", also: "anubias java fern stem root", means: "The thick green stem-root on plants like Anubias and Java Fern.", why: "Tie or glue it to wood or rock—if you bury it in sand, the plant rots." },
  { term: "Livebearer", cat: "aquatic", also: "guppy platy molly babies", means: "A fish that gives birth to swimming babies instead of laying eggs (guppies, platies, mollies).", why: "Mixed groups breed fast—plan where the babies will go before you buy." },
  { term: "Fry", cat: "aquatic", also: "baby fish", means: "Baby fish.", why: "Adults often eat them—dense plants give fry places to hide." },
  { term: "Drip Loop", cat: "aquatic", also: "cord power electrical safety outlet", means: "A U-shaped dip in a power cord, lower than the outlet.", why: "Water that runs down the cord drips off the bottom instead of into the plug." },
  { term: "GFCI Outlet", cat: "general", also: "gfi ground fault power bar electrical shock", means: "An outlet or power bar that cuts power in a split second if water causes a short.", why: "The best protection against shocks around aquariums—plug-in GFCI adapters work in any room." },
  // ---- Reptile & Frog ----
  { term: "Thermostat (Dimming / Proportional)", cat: "reptile", also: "heat controller", means: "A safety plug that controls how hot a heat lamp or mat gets.", why: "Never run a reptile heater without one—it prevents burns and overheating." },
  { term: "UVB Light", cat: "reptile", also: "uv bulb t5 t8 sunlight vitamin d3", means: "A special bulb (best as a long tube) that mimics sunlight so reptiles can use calcium.", why: "Old bulbs still glow after the UVB dies—replace every 6–12 months." },
  { term: "Basking Spot", cat: "reptile", also: "hot spot warm side", means: "The warmest zone in a reptile tank, where they warm up to digest food.", why: "Reptiles are cold-blooded and need both a warm side and a cool side." },
  { term: "Heat Projector (DHP)", cat: "reptile", also: "deep heat projector ceramic heat emitter che night heat", means: "A bulb that gives off warmth but almost no light.", why: "Gives gentle heat at night without bright light that disturbs sleep." },
  { term: "Humidity Gradient", cat: "reptile", also: "humid hide moist hide damp", means: "One damp area (like a humid hide) and one drier area in the tank.", why: "Lets your pet choose what it needs for healthy shedding, without mold or scale rot." },
  { term: "Impaction", cat: "reptile", also: "blockage constipation sand", means: "A dangerous gut blockage, often from swallowing the wrong bedding (like calcium sand).", why: "Safe soil mixes and proper heat for digestion help prevent it." },
  { term: "Shedding (Ecdysis)", cat: "reptile", also: "shed skin stuck shed", means: "Peeling off old skin as a reptile grows.", why: "Stuck shed around toes, tail tip or eyes usually means humidity is too low." },
  { term: "T5 HO (UVB Tube)", cat: "reptile", also: "t5 ho high output uvb tube 10% 12% 6%", means: "A thin, strong UVB tube light. The % (like 6% or 12%) tells you how strong it is.", why: "Desert reptiles like bearded dragons need the strong kind; ask staff for the % on your list." },
  { term: "Regurgitation", cat: "reptile", also: "throw up vomit", means: "When a snake or reptile brings its meal back up.", why: "Usually from handling too soon after eating or a tank that's too cool—wait 48 hours after meals." },
  { term: "Gut-Loading", cat: "reptile", also: "gutload feeder insects", means: "Feeding healthy food to insects for a day or two before your pet eats them.", why: "A well-fed bug is a more nutritious meal." },
  { term: "Dusting", cat: "reptile", also: "calcium powder supplement vitamin", means: "Shaking insects in calcium or vitamin powder before feeding.", why: "Prevents bone disease in reptiles and frogs that eat bugs." },
  { term: "Brumation", cat: "reptile", also: "hibernation winter slow", means: "A winter slow-down when some reptiles eat less and sleep more.", why: "Can be normal for bearded dragons and some snakes—but ask a vet if your pet is losing weight." },
  // ---- Bugs & Bioactive ----
  { term: "Bioactive", cat: "bugs", also: "living vivarium natural", means: "A living mini-ecosystem with real soil, live plants, and tiny bugs that eat waste.", why: "Stays cleaner, smells like a fresh forest, and cuts down on full tank scrubs." },
  { term: "Clean-Up Crew (CUC)", cat: "bugs", also: "cuc janitors", means: "Tiny harmless bugs (isopods and springtails) that eat poop, mold, and dead leaves.", why: "They're the natural janitors of a bioactive tank. Springtails are almost microscopic and eat the fuzzy white mold that pops up in new humid tanks—harmless to pets and people." },
  { term: "Springtails", cat: "bugs", also: "collembola", means: "Tiny white hopping bugs, smaller than a grain of rice, that eat mold.", why: "Microscopic janitors: fuzzy white mold on new wood or soil is their favourite food. One culture keeps a humid tank clean—harmless to pets and people." },
  { term: "UVA Light", cat: "reptile", also: "ultraviolet a uva near uv vision", means: "Near-ultraviolet light that many reptiles, frogs and fish can see.", why: "It helps them recognize food and each other. It supports natural behaviour, but only UVB makes vitamin D3." },
  { term: "Kelvin (K)", cat: "general", also: "color temperature colour 6500k daylight warm cool bulb", means: "A number for the colour of light: 2700K is warm yellow, 5000–6500K looks like daylight.", why: "It's colour, not strength. Planted tanks look best around 6500K—a higher number doesn't mean more growth." },
  { term: "CRI (Colour Rendering)", cat: "general", also: "cri color rendering index true colours bulb", means: "A 0–100 score for how true colours look under a light.", why: "90+ makes fish, frogs and plants look natural. It's about looks, not animal health." },
  { term: "Feeder Insects", cat: "reptile", also: "crickets roaches dubia mealworms food bugs feeders", means: "Live bugs raised as pet food—crickets, roaches, mealworms or fruit flies.", why: "Keep them fed (gut-loaded), dusted with calcium, and never wild-caught. The full Feeder-Insect Care guide is on every insect-eater's store list." },
  { term: "Fruit Fly Culture", cat: "bugs", also: "flightless fruit flies drosophila melanogaster hydei dart frog food", means: "A cup of food paste where flightless fruit flies breed—tiny live food for dart frogs and baby frogs.", why: "Each cup lasts a few weeks, so start a new one every week and you never run out." },
  { term: "Dormant Moss", cat: "bugs", also: "cushion moss mood moss fern moss brown dry native", means: "Hardy native mosses that turn brown or grey and 'sleep' when they dry out.", why: "Missed a misting? Don't toss it—mist again and most native mosses green up within days." },
  { term: "Drainage Layer (LECA)", cat: "bugs", also: "leca clay balls false bottom", means: "Lightweight clay pebbles under the soil that catch extra water.", why: "Stops plant roots from drowning and keeps soil from turning into stinky mud." },
  { term: "Molting", cat: "bugs", also: "moult molt exoskeleton shell", means: "When shrimp, isopods, or spiders shed their hard outer shell to grow.", why: "Leave the empty shell in the tank—they often eat it to recycle calcium." },
  { term: "Sling", cat: "bugs", also: "spiderling baby tarantula", means: "A baby tarantula (short for spiderling).", why: "Slings are tiny and fast—they need small enclosures and small prey." },
  // ---- General ----
  { term: "Substrate", cat: "general", also: "bedding floor sand gravel soil", means: "The floor layer of a tank (sand, gravel, soil, or paper towel).", why: "The wrong one can change water pH, trap waste, or irritate sensitive bellies." },
  { term: "Salmonella", cat: "general", also: "germs hygiene wash hands bacteria sick", means: "A germ that reptiles, frogs and their tank water can carry, even when they look healthy.", why: "Wash hands with soap after every touch. Health agencies don't recommend reptiles or amphibians in homes with kids under 5, adults 65+, pregnant people, or anyone with a weakened immune system." },
  { term: "Quarantine", cat: "general", also: "isolation new pet", means: "Keeping a new pet in a simple, separate setup (often on paper towel) for 30–90 days.", why: "Lets you spot hidden illness or mites before they reach your other pets." },
  { term: "Captive-Bred (CB)", cat: "general", also: "cb wild caught wc", means: "An animal born in captivity, not taken from the wild.", why: "Usually healthier, calmer, and better for wild populations—always ask." }
];

// ==========================================
// 6b. EXTRA SPECIES FACTS (match cards + "grows up" notes) — easy to edit
// ==========================================
const EXTRAS = {
  betta:      { home: "5–10 gal tank" },
  shrimp:     { home: "5–10 gal planted tank" },
  whitecloud: { home: "10+ gal tank, no heater" },
  platy:      { home: "20 gal tank" },
  corydoras:  { home: "20 gal long tank" },
  axolotl:    { home: "20 gal long tank, cool room", grow: "Starter: 20 gal long → Two adults: 30+ gal" },
  pacman:     { home: "10–20 gal tank", grow: "Starter: 10 gal → Adult: 20 gal long" },
  whites:     { home: "18×18×24\" tall tank" },
  crestie:    { home: "18×18×36\" tall tank (adult)", grow: "Starter: 12×12×18\" → Adult: 18×18×36\"" },
  leopard:    { home: "36×18×18\" tank" },
  bearded:    { home: "4×2×2 ft enclosure", grow: "Buy the adult 4×2×2 ft from day one—babies grow fast" },
  blueskink:  { home: "4×2×2 ft enclosure (adult)", grow: "Starter: 3×2 ft → Adult: 4×2×2 ft" },
  cornsnake:  { home: "4×2×2 ft enclosure (adult)", grow: "Starter: 20 gal long → Adult: 4×2×2 ft" },
  ballpython: { home: "4×2×2 ft enclosure (adult)", grow: "Starter: 3×1.5×1.5 ft → Adult: 4×2×2 ft" },
  isopods:    { home: "small ventilated bin" },
  curlyhair:  { home: "small, low tank", grow: "Sling: small deli cup → Adult: about 3× leg span wide", supervise: true },
  adf:        { home: "10 gal tank, water about 30 cm (12\") deep max" },
  snails:     { home: "5–10 gal tank with a tight lid" },
  dartfrog:   { home: "18×18×24\" planted glass terrarium" },
  jumper:     { home: "small tall enclosure with cross-ventilation" },
  garter:     { home: "36×18×18\" tank (1–2 snakes)", grow: "Starter: 20 gal long → Adult: 36×18×18\" or bigger for groups" },
  millipede:  { home: "5–10 gal tank, deep rotting-wood soil" }
};
const FOOD_LABEL = { nobugs: "No live bugs", bugs: "Eats live bugs or worms", mice: "Eats frozen mice" };

const PP_FACTS = {
  betta:      { temp: "25–27°C water", air: "pH 6.5–7.5" },
  shrimp:     { temp: "20–25°C water", air: "pH 6.8–7.8, some minerals" },
  whitecloud: { temp: "16–22°C water", air: "pH 6.5–7.8" },
  platy:      { temp: "22–26°C water", air: "pH 7.0–8.2 (hard water OK)" },
  corydoras:  { temp: "22–25°C water", air: "pH 6.5–7.5" },
  axolotl:    { temp: "16–20°C water (never above 22°C)", air: "pH 7.0–8.0" },
  pacman:     { temp: "24–27°C", air: "Humidity 60–80%" },
  whites:     { temp: "22–26°C, basking ~29°C", air: "Humidity 50–60%" },
  crestie:    { temp: "21–24°C (never above 27°C)", air: "Humidity 50–80%" },
  leopard:    { temp: "Warm 31–33°C · Cool 22–24°C", air: "Dry, plus 1 humid hide" },
  bearded:    { temp: "Basking 38–43°C · Cool 24–29°C", air: "Dry (30–40%)" },
  blueskink:  { temp: "Basking 38–43°C · Cool 24–27°C", air: "Humidity 40–60%" },
  cornsnake:  { temp: "Warm 29–30°C · Cool 22–24°C", air: "Humidity 40–60%" },
  ballpython: { temp: "Warm 31–33°C · Cool 24–27°C", air: "Humidity 60–80%" },
  isopods:    { temp: "Room temp 18–26°C", air: "One damp side, one dry side" },
  curlyhair:  { temp: "Room temp 21–26°C", air: "One slightly damp corner" },
  adf:        { temp: "24–26°C water", air: "pH 6.5–7.8" },
  snails:     { temp: "22–26°C water", air: "pH 7.0–8.2, harder water helps shells" },
  dartfrog:   { temp: "21–25°C (never above 27°C)", air: "Humidity 70–90%" },
  jumper:     { temp: "Room temp 21–27°C", air: "Light mist 1–2×/wk, good airflow" },
  garter:     { temp: "Warm 29–32°C · Cool 21–24°C", air: "Humidity 40–60%" },
  millipede:  { temp: "Room temp 21–26°C", air: "Damp soil, never soggy" }
};
const ROCK_INFO = {
  "Dragon Stone (Ohko)": { water: "No pH change (inert)", terr: "Great for hardscape", feel: "Crumbly edges—handle gently", tip: "Rinse the mud out of its holes before use." },
  "Clear / Rose / Smoky Quartz": { water: "No pH change (inert)", terr: "Safe", feel: "Very hard (Mohs 7)", tip: "Smooth, tumbled pieces are safest around fins." },
  "Amethyst & Citrine": { water: "No pH change (inert)", terr: "Safe", feel: "Hard (Mohs 7), sharp points", tip: "Turn sharp points away from long-finned fish." },
  "Lava Rock & Slate": { water: "No pH change (inert)", terr: "Great—holds good bacteria", feel: "Light & porous / flat & strong", tip: "File down sharp edges before use." },
  "Seiryu Stone / Limestone": { water: "Raises pH & hardness", terr: "Safe when dry", feel: "Fizzes with vinegar", tip: "Good for hard-water shrimp tanks—not soft-water fish." },
  "Malachite & Azurite": { water: "Leaks copper—toxic", terr: "Display only, kept dry", feel: "Soft (Mohs 3.5–4)", tip: "Keep it out of every tank. Wash hands after handling." },
  "Pyrite (Fool's Gold) & Galena": { water: "Rusts / may leak lead or sulfur", terr: "Display only, kept dry", feel: "Heavy metal ores", tip: "Keep galena away from young kids. Wash hands after handling." },
  "Selenite / Gypsum": { water: "Dissolves in water", terr: "Avoid humid tanks", feel: "Very soft (Mohs 2)", tip: "Dust with a dry cloth—never wash it." }
};
const CUSTOM_ROCK = { water: "Unknown—do the vinegar fizz test", terr: "Unknown—look it up first", feel: "Check hardness & edges", tip: "Unsure? Keep it dry and out of tanks until you know what it is." };
const LEVEL = { "Kid-Easy": 1, "Beginner": 2, "Beginner+": 3, "Intermediate": 4, "Advanced": 5 };
const TIME_TXT = { low: "Under 30 min / week", med: "1–2 hrs / week", high: "3+ hrs / week" };

const ODD_TOOLS = [
  { name: "Extendable Fork", item: "Long BBQ or telescoping fork", use: "Reaches and anchors plants in deep 55 gal tanks without soaking your sleeve.", tag: "Aquatic" },
  { name: "Turkey Baster", item: "Kitchen baster (new, tank-only)", use: "Spot-vacuums shrimp poop and leftover food, and gently target-feeds fry.", tag: "Shrimp & fish" },
  { name: "Makeup Brush", item: "Soft, clean powder brush", use: "Dusts algae off rims and tidies delicate terrarium moss without scratching glass.", tag: "Bioactive" },
  { name: "Dental Mirror", item: "Small inspection mirror", use: "Peeks under rock caves and hides without lifting them and stressing your pet.", tag: "Reptile" },
  { name: "Pipette / Syringe", item: "Plastic dropper or needle-free syringe", use: "Spot-feeds liquid foods and waters tiny seedlings in terrariums.", tag: "All tanks" },
  { name: "Bio-Active Water Trench", item: "Shallow glass baking dish", use: "Bury it level with the soil, line it with aquarium gravel and add floating plants—a natural forest puddle. Keep it shallow with a stone ramp so small animals can climb out, and change the water often.", tag: "Bioactive" },
  { name: "Charcoal Bio-Filter", item: "Horticultural charcoal", use: "Mix about 20% into the substrate. It helps soak up odours and its tiny pores give springtails a hiding 'penthouse'.", tag: "Bioactive" },
  { name: "Clean-Up Crew Boosters", item: "Bee pollen + crushed cuttlebone", use: "A pinch mixed into the lower soil layer of an isopod bin adds protein and calcium. Use cuttlebone (not limestone powder) in pH-sensitive frog or plant tanks, and remove anything that molds.", tag: "Isopods" },
  { name: "Polarized Sunglasses / Clip-On CPL Lens", item: "Polarized sunglasses or a clip-on circular polarizer (CPL) phone lens", use: "Cuts aquarium glass glare so fish, shrimp and plant colours pop—great for photos and spotting tiny shrimp.", tag: "Aquatic" },
  { name: "Vertical Bio-Wall", item: "Natural cork tiles or capillary (wicking) terrarium fabric", use: "Fix to the back wall to pin live moss and air plants. Use untreated, glue-free cork, and let air plants dry between mistings.", tag: "Bioactive" }
];

// ==========================================
// QUIZ TRAITS (used by the Match Quiz and Compare tool)
//   awake: "day" | "dusk" (evening & night) | "night" (sleeps by day) | "both"
//   life:  [min, max] years      heat: "hide" (no-AC homes) | "flag" (heat-sensitive)
//   travel: "hard" = needs daily care      big: true = 4×2×2 ft enclosure
//   space: 1 desk corner (<1 ft) · 2 dresser (~2 ft) · 3 stand (~3 ft) · 4 big stand (4 ft+)
//   colony: true = lifetime cost shown per 5 years
//   heads: one honest "Heads up" line
// ==========================================
const TRAITS = {
  betta:      { space: 2, awake: "day",   life: [3, 5],   heads: "Males must live alone—never add a second betta or fin-nipping fish." },
  shrimp:     { space: 2, colony: true, awake: "both",  life: [1, 2],   heat: "flag", heads: "Tiny and shy: you'll see more shrimp in a mossy tank, and most fish eat the babies." },
  whitecloud: { space: 2, awake: "day",   life: [3, 5],   heads: "Need a group of 6 or more and a tight lid—they can jump." },
  platy:      { space: 3, awake: "day",   life: [3, 4],   heads: "They breed fast—expect babies unless you keep all males or all females." },
  corydoras:  { space: 3, awake: "both",  life: [5, 10],  heads: "Need a group of 6 or more and soft sand; sharp gravel wears down their whiskers." },
  axolotl:    { space: 3, awake: "dusk",  life: [10, 15], heat: "hide", heads: "Summer heat above 22°C is dangerous—you may need a fan or chiller." },
  pacman:     { space: 2, awake: "night", life: [10, 15], heads: "Spends most days buried, and bites hard if fingers look like food." },
  whites:     { space: 2, awake: "night", life: [15, 20], heads: "Sleeps most of the day and gets chubby if overfed." },
  crestie:    { space: 2, awake: "night", life: [15, 20], heat: "flag", heads: "Jumpy when young, and a dropped tail never grows back." },
  leopard:    { space: 3, awake: "dusk",  life: [15, 20], heads: "Mostly naps in a hide by day and wakes up in the evening." },
  bearded:    { space: 4, awake: "day",   life: [10, 15], travel: "hard", big: true, heads: "Needs a big 4×2×2 ft home, strong UVB and fresh greens every day." },
  blueskink:  { space: 4, awake: "day",   life: [15, 20], big: true, heads: "Costs more up front and grows into a big, strong lizard." },
  cornsnake:  { space: 4, awake: "dusk",  life: [15, 20], big: true, heads: "Escape artist: needs a locking lid, and eats frozen mice." },
  ballpython: { space: 4, awake: "night", life: [20, 30], big: true, heads: "Can live 30+ years and may skip meals for weeks in winter." },
  isopods:    { space: 1, colony: true, awake: "night", life: [2, 3],   heads: "Not cuddly—they hide under bark and come out at night." },
  curlyhair:  { space: 1, awake: "night", life: [15, 25], heads: "Watch-only: flicks itchy hairs, and females can live 20+ years." },
  adf:        { space: 2, awake: "both",  life: [5, 10],  heads: "Slow, nearly blind eaters—fish steal their food, so target-feed them." },
  snails:     { space: 2, awake: "both",  life: [1, 2],   heads: "Nerites lay hard white eggs on glass that never hatch; mystery snails escape without a lid." },
  dartfrog:   { space: 2, awake: "day",   life: [10, 15], heat: "flag", travel: "hard", heads: "You'll raise fruit flies at home—a fresh culture every week, for years." },
  jumper:     { space: 1, awake: "day",   life: [1, 2],   heads: "Short life (1–2 years)—a great first pet, but expect to say goodbye sooner." },
  garter:     { space: 3, awake: "day",   life: [6, 10],  heads: "Musky and wiggly at first, and needs a varied diet—not just one food." },
  millipede:  { space: 2, awake: "dusk",  life: [3, 7],   heads: "Spends lots of time buried, especially when molting—patience required." }
};
const SPACE_TXT = { 1: "Desk corner (under 1 ft)", 2: "Dresser / nightstand (about 2 ft)", 3: "Stand (about 3 ft)", 4: "Big stand (4 ft+)" };
const AWAKE_TXT = { day: "Daytime active", dusk: "Evenings & night", night: "Night owl (sleeps by day)", both: "Active day & night" };

// ==========================================
// THINK TWICE: popular impulse buys that are harder than they look
// ==========================================
const THINK_TWICE = [
  { name: "Goldfish in a bowl", why: "Goldfish grow to 15–30 cm, live 10–20+ years and make a lot of waste. They need a filtered 30+ gal tank or a pond—not a bowl." },
  { name: "Hermit crabs", why: "Almost all are wild-caught. They need 70–90% humidity, heat, fresh and salt water, deep sand to molt, and spare shells. Kept right, they live 10–20+ years; most in kit setups die within months." },
  { name: "Baby turtles", why: "Selling turtles under 4 in (10 cm) as pets has been banned in the US since 1975 because of Salmonella. Sliders grow to dinner-plate size, need a huge filtered tank with UVB, and live 20–40 years." },
  { name: "Chameleons", why: "They stress easily, dislike handling, and need screen enclosures, daily misting, strong UVB, live insects and an exotic vet. A great pet for experienced keepers—not a first one." }
];

// ==========================================
// LIVING WITH IT (fridge chart, vet signs, vacation plan) — one entry per species
//   vetTitle: optional heading for pets that rarely need a vet (bugs, snails)
// ==========================================
const REVIEWED = "Dec 2026";
const LIVING = {
  betta: {
    daily: ["Feed 3–4 pellets (skip 1 day a week)", "Check the heater: 25–27°C", "Look: fins open, swimming, eating"],
    weekly: ["25% water change with dechlorinated water", "Test ammonia / nitrite / nitrate", "Wipe algae off the glass"],
    monthly: ["Swish the filter sponge in old tank water", "Trim plants, remove dead leaves", "Check the heater & light timer"],
    vet: ["Clamped fins or lying on the bottom for days", "White fuzzy or cottony patches", "Tiny gold or white dust-like spots", "Swollen belly with scales sticking out (pinecone look)", "Not eating for 3+ days"],
    away: "Healthy adults can skip food for 3–5 days. Skip 'vacation feeder' blocks—they dirty the water.",
    sitter: ["Feed one pre-portioned pill-box dose every 2–3 days—no extra", "Check the heater light is on and it reads 25–27°C", "Call you if the fish stops moving or the tank leaks"]
  },
  shrimp: {
    daily: ["Quick look: shrimp grazing on moss and glass", "Check the temperature: 20–25°C"],
    weekly: ["Feed a pinch every 1–2 days; remove leftovers after 2 hours", "Top off evaporated water with dechlorinated water", "Test hardness (GH/KH) and nitrate"],
    monthly: ["10–15% water change—add new water very slowly", "Squeeze the sponge filter in old tank water", "Thin out moss and plants"],
    vetTitle: "Warning signs",
    vet: ["Several shrimp dying in one day—test water and check for copper right away", "Shrimp stuck mid-molt, or a white ring behind the head", "Whole colony hiding and not eating", "Milky-white or cloudy bodies", "Tiny white worms on heads (ask a shop or aquatic vet)"],
    away: "A healthy colony can go 1–2 weeks without food—they graze algae and biofilm.",
    sitter: ["Don't feed (really!)", "Top off with dechlorinated water if the level drops", "Keep the lid on and the light timer running"]
  },
  whitecloud: {
    daily: ["Feed a pinch they finish in 2 minutes", "Count the group and check the lid is closed"],
    weekly: ["25% water change with dechlorinated water", "Test the water", "Wipe the glass"],
    monthly: ["Rinse filter media in old tank water", "Trim plants", "Check the thermometer: 16–22°C"],
    vet: ["Gasping at the surface (test water, add an air stone)", "White spots like grains of salt", "Ragged or fuzzy fins", "Hiding alone and not eating", "Bent body or swollen belly"],
    away: "Healthy adults can skip food for 5–7 days.",
    sitter: ["At most one tiny pre-portioned pinch every 3 days", "Keep the lid closed—they jump", "Check the filter is running"]
  },
  platy: {
    daily: ["Feed a small pinch twice a day", "Count fish and look for babies", "Check the temperature: 22–26°C"],
    weekly: ["25% water change", "Test nitrate", "Wipe the glass"],
    monthly: ["Rinse filter media in old tank water", "Trim plants", "Rehome extra babies through a local shop or club"],
    vet: ["Gasping or clamped fins", "White salt-grain spots", "Fuzzy patches on skin or fins", "Swollen belly with scales sticking out", "Stringy white poop and not eating"],
    away: "Healthy adults can skip food for 3–5 days.",
    sitter: ["One pre-portioned pinch every 2 days", "Leave babies alone", "Call you if fish are gasping at the top"]
  },
  corydoras: {
    daily: ["Feed sinking wafers at lights-out", "Watch the group scooting on the sand", "Check the temperature: 22–25°C"],
    weekly: ["25% water change; gently vacuum the sand surface", "Test the water"],
    monthly: ["Rinse filter media in old tank water", "Check the sand is clean and smooth", "Check the heater"],
    vet: ["Red or worn-down whiskers (barbels)", "Darting to the surface again and again", "Lying on its side", "White fuzz on skin or fins", "Not eating for 3+ days"],
    away: "Healthy adults can skip food for 4–6 days.",
    sitter: ["Drop in one sinking wafer every 2–3 days", "Check the heater light is on"]
  },
  axolotl: {
    daily: ["Check water temp: 16–20°C (never above 22°C)", "Look: gills fluffy, eating, walking normally", "Remove uneaten food within 30 minutes"],
    weekly: ["Feed earthworms or pellets 2–3 times", "20–30% water change with dechlorinated water", "Test ammonia / nitrite / nitrate"],
    monthly: ["Rinse the filter sponge in old tank water", "Test the fan or chiller before summer", "Check nothing in the tank is small enough to swallow"],
    vet: ["Gills curled forward and shrinking", "Floating upside down or can't stay on the bottom", "White cotton-like fuzz on gills or skin", "Not eating for over a week", "Red patches on skin, legs or tail"],
    away: "Healthy adults can go 1–2 weeks without food if the water stays cool.",
    sitter: ["Feed 1–2 worms twice a week at most", "If water goes above 22°C, turn on the fan or float a frozen water bottle", "Never add tap water without conditioner"]
  },
  pacman: {
    daily: ["Check temp (24–27°C) and humidity", "Fresh dechlorinated water dish", "Spot-clean poop"],
    weekly: ["Feed: babies 2–3 times, adults every 7–10 days", "Light misting", "Replace soggy, smelly substrate spots"],
    monthly: ["Partial substrate change", "Check the heat mat thermostat", "Weigh and note it"],
    vet: ["Red belly or legs", "Not eating for 3+ weeks (outside a winter slowdown)", "Cloudy or swollen eyes", "Can't flip upright", "Bloated or lumpy body"],
    away: "Adults can go about 2 weeks between meals.",
    sitter: ["Refill the water dish with dechlorinated water", "Don't feed", "Check the heat is on"]
  },
  whites: {
    daily: ["Fresh dechlorinated water dish", "Light evening mist", "Check temps: 22–26°C"],
    weekly: ["Feed dusted insects 2–3 times", "Spot-clean and wipe the glass"],
    monthly: ["Scrub the water dish", "Check the light / UVB timer", "Weigh—watch for fat rolls over the eyes"],
    vet: ["Red belly or legs", "Skin dull, sticky or dark for days", "Not eating for 2+ weeks", "Swollen legs or bloated body", "Cloudy eyes or rubbing its nose raw"],
    away: "Adults can go 7–10 days without food.",
    sitter: ["Refill the water dish", "Mist once a day", "Don't feed unless you're gone more than 10 days"]
  },
  crestie: {
    daily: ["Evening mist", "Check the temperature (never above 27°C)"],
    weekly: ["Fresh powdered diet every 2–3 days; remove the old cup", "Spot-clean", "Optional: a few dusted insects once a week"],
    monthly: ["Weigh and note it", "Clean the glass, trim plants", "Replace UVB on the maker's schedule (if used)"],
    vet: ["Wavy jaw, bendy legs or floppy tail (calcium problem)", "Stuck shed on toes or tail", "Weight loss or a thin tail base", "Not eating for 2+ weeks", "Swelling, or a dropped-tail spot that looks infected"],
    away: "Adults are fine for 5–7 days with fresh diet set out.",
    sitter: ["Swap the food cup every 2–3 days", "Mist each evening", "Keep the room under 27°C"]
  },
  leopard: {
    daily: ["Check warm side (31–33°C surface) and cool side", "Fresh water dish", "Spot-clean the poop corner"],
    weekly: ["Feed dusted insects 2–3 times (adults)", "Re-dampen the humid hide", "Check temps with the temp gun"],
    monthly: ["Weigh and check tail thickness", "Deep-clean hides and decor", "Check the UVB replacement date"],
    vet: ["Tail getting thin quickly", "Stuck shed on toes or tail tip", "Bendy legs or soft jaw (calcium problem)", "Bloated, with no poop for 2+ weeks", "Runny or bloody poop"],
    away: "Healthy adults can go 7–10 days without food.",
    sitter: ["Refill the water dish", "Check the heat is on", "Only feed (a few dusted insects) if you're gone more than a week"]
  },
  bearded: {
    daily: ["Fresh greens and veggies (plus insects for babies)", "Check basking spot: 38–43°C", "Spot-clean"],
    weekly: ["Dusted insects 2–3 times for adults", "Clean the glass", "Optional warm soak"],
    monthly: ["Weigh and note it", "Check the UVB date—replace every 6–12 months", "Deep-clean decor"],
    vet: ["Shaky or twitching legs, or a soft jaw", "Not eating and very sleepy (outside winter slowdown)", "Black beard and hiding for days", "Stuck shed on toes or tail", "Runny poop, or no poop for 2+ weeks"],
    away: "Adults can manage 3–5 days with lights and heat on timers. Babies need food daily.",
    sitter: ["Offer fresh greens every day", "Insects only as written on your note", "Check lights and heat come on"]
  },
  blueskink: {
    daily: ["Fresh water", "Check basking spot: 38–43°C", "Spot-clean"],
    weekly: ["Feed adults 2–3 times: mostly veggies plus protein", "Check humidity", "Clean the glass"],
    monthly: ["Weigh and note it", "Check the UVB date", "Deep-clean decor"],
    vet: ["Stuck shed on toes or tail", "Swollen eyes or bubbles at the nose", "Not eating for 3+ weeks (outside winter)", "Runny poop", "Lumps, cuts or burns"],
    away: "Healthy adults can go 7–10 days without food.",
    sitter: ["Fresh water and a heat check", "Feed once if you're gone over a week"]
  },
  cornsnake: {
    daily: ["Peek in (don't disturb)", "Check the water dish and warm side (29–30°C)", "Check the lid is locked"],
    weekly: ["Spot-clean", "Feed a thawed mouse: babies every 5–7 days, adults every 10–14 days"],
    monthly: ["Scrub the water dish", "Check the humid hide for shedding", "Log weight and sheds"],
    vet: ["Bubbles at the nose, wheezing or open-mouth breathing", "Stuck shed rings or eye caps", "Tiny black moving dots (mites)", "Bringing meals back up", "Swollen mouth, lumps or burns"],
    away: "Adults can go 2–3 weeks between meals.",
    sitter: ["Fresh water", "Check the lid is locked and heat is on", "No feeding or handling"]
  },
  ballpython: {
    daily: ["Check water, temps and humidity (60–80%)", "Check the lid is locked"],
    weekly: ["Spot-clean", "Feed a thawed rodent: babies every 7 days, adults every 10–14 days"],
    monthly: ["Scrub the water dish", "Check the humid hide", "Weigh and note it"],
    vet: ["Bubbles, wheezing or open-mouth breathing", "Stuck shed or eye caps", "Mites (tiny black dots)", "Refusing food AND losing weight (fasting alone can be normal)", "Head wobble or staring straight up—see a vet right away"],
    away: "Adults can go 2–3 weeks between meals.",
    sitter: ["Fresh water", "Check the lid is locked and heat is on", "No feeding or handling"]
  },
  isopods: {
    daily: ["Nothing needed—peek under the bark at night with a flashlight"],
    weekly: ["Mist the damp side", "Add a veggie slice or fish flake", "Remove moldy leftovers"],
    monthly: ["Add fresh leaf litter and a little rotting wood", "Check the cuttlebone (calcium)", "Split the colony if it's crowded"],
    vetTitle: "Warning signs",
    vet: ["Lots of dead isopods (too dry or too wet)", "Mites swarming over food", "Bad smell (too wet or old food)", "Mold covering everything—feed less, add springtails"],
    away: "A colony is fine for 2–3 weeks with leaf litter and damp moss.",
    sitter: ["Nothing—maybe one misting a week"]
  },
  curlyhair: {
    daily: ["Look only", "Check the water dish"],
    weekly: ["Offer 1–2 insects; remove any not eaten within 24 hours", "Lightly dampen one corner"],
    monthly: ["Spot-clean", "Check the lid locks"],
    vetTitle: "Warning signs",
    vet: ["Lying on its back is usually molting—don't touch!", "Legs curled tightly under the body (get expert help now)", "Shriveled, wrinkly abdomen (dehydrated)", "White fuzz or mites", "Stuck molt, or a fall with leaking fluid"],
    away: "Adults can go 2–4 weeks without food.",
    sitter: ["Refill the water dish only", "Never open the lid if you can avoid it"]
  },
  adf: {
    daily: ["Watch them swim up for air (normal!)", "Check the temperature: 24–26°C"],
    weekly: ["Feed 3 times with a turkey baster", "20–25% water change", "Remove leftovers"],
    monthly: ["Rinse the sponge filter in old tank water", "Check the lid for gaps", "Check gravel is too big to swallow"],
    vet: ["Floating and puffed up like a balloon", "White fuzzy patches", "Red legs or skin peeling nonstop", "Not eating for 4+ days", "Staying at the surface all the time"],
    away: "Healthy adults can skip food for 3–4 days.",
    sitter: ["Baster-feed one pre-portioned cube every 3 days", "Check the heater light is on"]
  },
  snails: {
    daily: ["Check they're moving; flip an upside-down mystery snail"],
    weekly: ["Algae wafer or blanched veggie 2–3 times", "20% water change", "Keep a cuttlebone in the tank"],
    monthly: ["Check shells for pits or white patches", "Rinse the filter in old tank water", "Scrape nerite eggs off the glass if you like"],
    vetTitle: "Warning signs",
    vet: ["Pitted or flaking shell (needs more calcium)", "Not moving and a strong bad smell (remove a dead snail fast)", "Hiding inside with the door shut for days", "Body hanging limp out of the shell", "Always climbing to the top (test the water)"],
    away: "Snails can go 1–2 weeks grazing on algae.",
    sitter: ["Nothing—unless a snail dies (remove it)"]
  },
  dartfrog: {
    daily: ["Mist 1–2 times", "Feed dusted fruit flies every 1–2 days", "Check the room is under 27°C"],
    weekly: ["Start a new fruit fly culture", "Clean the front glass", "Check humidity: 70–90%"],
    monthly: ["Trim plants", "Check springtails are thriving; add more if low", "Replace supplement powders every 6 months"],
    vet: ["Thin, bony hips", "Weak or floppy back legs, missing flies", "Sitting in the open all day and not eating", "Cloudy eyes or skin sores", "Bloated body"],
    away: "Adults can go 4–7 days if you add extra flies and springtails before leaving.",
    sitter: ["Mist daily (or check the auto-mister ran)", "Tap in 1–2 scoops of dusted flies every other day", "Keep the room under 27°C"]
  },
  jumper: {
    daily: ["Say hi—jumpers watch you back", "Check it's not sealed in a molt hammock (if so, leave it alone)"],
    weekly: ["Offer 1–2 insects every 2–4 days", "Mist one wall lightly 1–2 times", "Remove leftovers and old prey bits"],
    monthly: ["Spot-clean the floor", "Check vents are clear and dry", "Restart the fruit fly culture (slings)"],
    vetTitle: "Warning signs",
    vet: ["Shriveled, shrinking abdomen (dehydrated)", "Stuck in an old skin after a molt", "Mold in the enclosure (improve airflow)", "Not eating for weeks outside a molt", "Mites on the body"],
    away: "Adults can go 1–2 weeks without food.",
    sitter: ["One light mist on a wall midweek", "No feeding needed for a week"]
  },
  garter: {
    daily: ["Check the warm side (29–32°C) and cool side", "Fresh water dish (they drink and soak a lot)", "Check the lid is locked"],
    weekly: ["Feed 1–2 times (adults): worms, thawed fish fillet or scented pinkies", "Add vitamins on fish meals", "Spot-clean; scrub the water dish"],
    monthly: ["Weigh and note it", "Check the UVB date", "Deep-clean hides; check humidity hide"],
    vet: ["Bubbles at the nose or open-mouth breathing", "Wobbly head, twisting or stargazing (can be vitamin B1 deficiency)", "Stuck shed or eye caps", "Blisters or sores from wet bedding", "Not eating plus weight loss"],
    away: "Adults can go 7–10 days between meals.",
    sitter: ["Fresh water every 2 days", "Check heat and lights come on", "No feeding or handling"]
  },
  millipede: {
    daily: ["Nothing needed—peek at night with a dim light"],
    weekly: ["Mist to keep the soil damp", "Add fresh leaves and a veggie slice", "Remove moldy food"],
    monthly: ["Top up rotting wood and leaf litter", "Check the cuttlebone", "Check soil is still deep (10+ cm)"],
    vetTitle: "Warning signs",
    vet: ["Coiled on the surface for days and not burrowing", "Mites swarming over the body", "Dry, crumbly substrate (dehydration)", "Missing legs after a bad molt", "Bad smell (too wet or old food)"],
    away: "Millipedes are fine for 2–3 weeks with deep, damp soil and leaf litter.",
    sitter: ["One misting a week", "Don't dig in the soil"]
  }
};

// Kid jobs by age, by pet group ("water", "herp" = reptile/amphibian, "bug")
const KID_JOBS = {
  water: [
    ["Ages 3–5", "With a grown-up: say good morning, spot every fish, help pour a pre-measured pinch. Wash hands after."],
    ["Ages 6–8", "Check the thermometer, feed the measured amount, help top off water."],
    ["Ages 9–12", "Run the water test kit, log results, help with the weekly water change."],
    ["Ages 13+", "Do the weekly routine solo; clean the filter sponge in old tank water."]
  ],
  herp: [
    ["Under 5", "Watch only—no touching the pet, tank or water (health agencies' advice)."],
    ["Ages 6–8", "Read the thermometer and hygrometer, refill water, help mist. Wash hands every time."],
    ["Ages 9–12", "Dust feeder insects, spot-clean with paper towel, log feeding and weight."],
    ["Ages 13+", "Feed, check lights and thermostat, deep-clean with an adult."]
  ],
  bug: [
    ["Ages 3–5", "With a grown-up: spot the critters with a flashlight, drop in a veggie slice."],
    ["Ages 6–8", "Mist the damp side, add leaf litter, refill the water dish."],
    ["Ages 9–12", "Remove old food, check for mold and mites, log what you see."],
    ["Ages 13+", "Run the whole routine; split crowded colonies with an adult."]
  ]
};

// Feeder insects: keeping them alive and healthy (shown on every insect-eater)
const FEEDER_CARE = [
  ["Crickets", "Ventilated bin with egg crates, kept dry. Give veggie slices or water crystals—never open water (they drown). Clean every few days."],
  ["Dubia & discoid roaches", "Smooth-sided bin with egg crates, kept warm (24–30°C). Quiet, low smell, can't climb clean plastic."],
  ["Mealworms", "Container of oats or bran with a carrot slice. Store mealworms in the fridge; superworms at room temp."],
  ["Fruit flies", "Culture cups at 21–24°C (too warm kills them). Start a new cup every week so you never run out."],
  ["Gut-load first", "Feed insects greens, veggies or gut-load food for 24–48 hours before they become dinner."],
  ["Dust every meal", "Shake insects in a cup with calcium powder; add a multivitamin about once a week (follow your vet or the label)."],
  ["Safety", "Never feed wild-caught bugs (pesticides) or fireflies (toxic to lizards). Insects no wider than the space between the pet's eyes. Remove uneaten crickets—they nibble sleeping pets."]
];

// Power outages (winter) by group — general guidance
const OUTAGE = {
  water: "Wrap the tank in blankets, run a battery air pump, and don't feed until power is back. Tanks lose heat slowly—healthy fish usually cope for several hours to a day if the room stays above about 15°C. Oxygen runs low before heat does.",
  reptile: "Move to the warmest room. For long outages, put the pet in a ventilated cooler or box with towels and a heat pack wrapped in a towel—never touching the pet, and with air holes (air-activated packs use oxygen). Healthy adults usually handle a day or two at room temperature. Don't feed until warm again—they can't digest cold.",
  amphibian: "Frogs and axolotls handle cool better than heat. Keep them dark and humid, and skip heat packs unless the room drops below about 15°C. Don't feed until warm again.",
  bug: "Isopods and tarantulas usually cope for days at room temperature above about 15°C. Keep them away from cold windows and doors.",
  cold: "If your home drops near 10°C, move pets to a warm home (family, friends) and call your exotic vet for advice."
};
const SEASONS = {
  summer: "Summer heat: keep the tank out of sunny windows, close the blinds, aim a fan across the water surface or room, and never trust a hot room to 'cool down tonight'.",
  axolotl: "Axolotls: above 22°C is dangerous—float frozen water bottles and run a fan; a chiller helps in hot rooms.",
  dry: "Dry winter air: furnace heat can crash humidity. Mist more, cover part of a screen lid, and check the hygrometer daily.",
  windows: "Winter windows: keep tanks off cold windowsills and away from drafty doors and heat vents."
};

// ==========================================
// MATERIALS TO STRICTLY AVOID (shown in Is It Safe? → Soil and Rocks)
// ==========================================
const AVOID_UNIVERSAL = [
  ["Cedar, pine & eucalyptus wood", "Strong aromatic oils irritate skin, eyes and lungs. Use cork bark, grapevine, mopani or oak instead."],
  ["Rusting metal mesh", "Rust flakes and sharp edges cut skin. Use stainless steel or plastic-coated mesh only."],
  ["Limestone in bioactive soil", "It slowly raises pH and hardness. Keep it out of soil mixes and soft-water tanks (it fizzes in the vinegar test)."],
  ["Calcium sand & industrial silica", "Calci-sand can clump in the gut (impaction); fine silica dust irritates eyes and lungs. Use washed play sand mixed with soil."]
];
const AVOID_ANIMAL = [
  ["Corn, rat & garter snakes", "Lava rock and pumice—sharp, rough edges scrape thin scales and bellies."],
  ["Ball pythons & other heavy bodies", "Unsecured stacked stones—a heavy snake can shift them and get crushed. Glue stacks with aquarium silicone or set them on the tank floor before adding soil."]
];

// ==========================================
// PRINTABLES & FORMS (Local & Used) — each prints on ONE page
//   row types: line (label, half) · checks (label, opts) · checklist (items) · table (cols, n, widths) · lines (label, n) · terms (text)
// ==========================================
const FORMS = [
  { id: "sale", short: "Bill of Sale", title: "Live Animal Bill of Sale & Health Record",
    sub: "For expos and private sales. Both people keep a copy.",
    rows: [
      { t: "line", label: "Date of sale", half: true }, { t: "line", label: "Price ($)", half: true },
      { t: "line", label: "Seller name & phone", half: true }, { t: "line", label: "Buyer name & phone", half: true },
      { t: "line", label: "Species (common & scientific name)" },
      { t: "line", label: "Morph / colour / ID", half: true }, { t: "line", label: "Hatch or birth date", half: true },
      { t: "checks", label: "Sex", opts: ["Male", "Female", "Unsexed"] },
      { t: "checks", label: "Origin", opts: ["Captive-bred", "Captive-hatched", "Wild-caught", "Unknown"] },
      { t: "checks", label: "Feeding method", opts: ["Frozen/thawed", "Live", "Pellets / powder diet"] },
      { t: "line", label: "Current diet & food size", half: true }, { t: "line", label: "Last meal date", half: true },
      { t: "line", label: "Last shed / weight / known health notes" },
      { t: "terms", text: "7-day health terms: The seller states the animal is eating and has no known illness or parasites. If signs of illness appear within 7 days of sale, the buyer contacts the seller with a vet note. Agreed remedy:" },
      { t: "checks", label: "", opts: ["Refund", "Replacement", "None — sold as-is"] },
      { t: "terms", text: "The buyer agrees to quarantine the animal away from other pets for 30–90 days and to never release it outdoors." }
    ],
    sigs: ["Seller signature", "Buyer signature"] },
  { id: "tank", short: "As-Is Tank Slip", title: "Used Tank & Gear “As-Is” Leak-Test Slip",
    sub: "For Kijiji, Marketplace and garage-sale tanks. Test before money changes hands.",
    rows: [
      { t: "line", label: "Date", half: true }, { t: "line", label: "Price ($)", half: true },
      { t: "line", label: "Seller name & phone", half: true }, { t: "line", label: "Buyer name & phone", half: true },
      { t: "line", label: "Tank size (L × W × H) / gallons or litres" },
      { t: "lines", label: "Items included (lid, light, filter, heater, stand…)", n: 2 },
      { t: "checklist", items: ["Filled with water for 24–48 hours (outside or in a tub) — no drips or damp spots", "Silicone seams intact — no peeling, gaps or bubbles", "No chips or cracks in the glass, especially edges and corners", "Bottom panel has no deep scratches; rim / frame not cracked", "Electrical gear tested: cords not frayed, heater and filter switch on"] },
      { t: "lines", label: "Silicone, crack or other notes", n: 3 },
      { t: "terms", text: "Sold AS-IS with no warranty. The buyer has inspected and tested the items above and accepts their condition. Tip: never clean a tank with dish soap—use hot water and vinegar, then rinse." }
    ],
    sigs: ["Seller signature", "Buyer signature"] },
  { id: "sitter", short: "Sitter & Vet Consent", title: "Pet-Sitter Care & Emergency Vet Consent",
    sub: "Leave this on the tank. One sheet per pet.",
    rows: [
      { t: "line", label: "Pet name & species", half: true }, { t: "line", label: "Away from / to (dates)", half: true },
      { t: "line", label: "Owner name & phone", half: true }, { t: "line", label: "Sitter name & phone", half: true },
      { t: "line", label: "Emergency contact (name & phone)" },
      { t: "line", label: "Exotic vet clinic & phone", half: true }, { t: "line", label: "Clinic address", half: true },
      { t: "table", cols: ["Day", "Feed? (what & how much)", "Water / temp check", "Done ✓"], n: 7, widths: [12, 48, 28, 12] },
      { t: "line", label: "Safe temperature range", half: true }, { t: "line", label: "Humidity / water notes", half: true },
      { t: "lines", label: "Please do NOT…", n: 1 },
      { t: "terms", text: "Emergency vet consent: I authorize the sitter named above to take my pet to the clinic above, or the nearest exotic-pet vet, if it is sick or injured. I approve care up to a maximum of $________ without reaching me first, and I will pay all costs." }
    ],
    sigs: ["Owner signature & date", "Sitter signature"] },
  { id: "rehome", short: "Rehoming Agreement", title: "Safe Rehoming / Surrender Agreement",
    sub: "Hobbyist to hobbyist. Honest health info protects everyone.",
    rows: [
      { t: "line", label: "Date", half: true }, { t: "line", label: "Pet name / ID", half: true },
      { t: "line", label: "Current owner & phone", half: true }, { t: "line", label: "New owner & phone", half: true },
      { t: "line", label: "Species", half: true }, { t: "line", label: "Age & sex", half: true },
      { t: "lines", label: "Health disclosure: known conditions, injuries, meds, last vet visit", n: 3 },
      { t: "lines", label: "Diet, feeding schedule & quirks", n: 2 },
      { t: "checks", label: "Fee", opts: ["Free", "Rehoming fee: $________"] },
      { t: "lines", label: "Enclosure & supplies included", n: 1 },
      { t: "terms", text: "The new owner agrees to provide proper housing, food, heat/light and vet care, and to NEVER release this animal into local waterways or the wild—it can spread disease, harm wildlife, and is illegal in many places. If they can no longer keep it, they will rehome it responsibly." },
      { t: "checks", label: "", opts: ["New owner will offer it back to the current owner first"] }
    ],
    sigs: ["Current owner signature", "New owner signature"] },
  { id: "feedlog", short: "10-Meal Feeding Log", title: "Breeder Lineage & 10-Meal Feeding Log",
    sub: "Pairs with the Green-Light Checklist: 10 unassisted meals in a row = established feeder.",
    rows: [
      { t: "line", label: "Species & morph", half: true }, { t: "line", label: "Hatch date", half: true },
      { t: "line", label: "Breeder name & contact", half: true }, { t: "line", label: "Clutch / litter #", half: true },
      { t: "line", label: "Sire (father) ID & morph", half: true }, { t: "line", label: "Dam (mother) ID & morph", half: true },
      { t: "table", cols: ["#", "Date", "Food item & size", "Ate unassisted?", "Notes (refused, regurgitated, shed)"], n: 10, widths: [6, 14, 30, 18, 32] },
      { t: "line", label: "Unassisted streak at sale (meals in a row)", half: true }, { t: "line", label: "Last shed date", half: true }
    ],
    sigs: ["Breeder signature", "Buyer signature"] },
  { id: "consign", short: "Trade-In Slip", title: "Local Store Trade-In / Consignment Slip",
    sub: "For breeders, hobbyists and store owners.",
    rows: [
      { t: "line", label: "Date", half: true }, { t: "line", label: "Store name", half: true },
      { t: "line", label: "Consignor name & phone", half: true }, { t: "line", label: "Staff name", half: true },
      { t: "table", cols: ["Item or animal", "Qty", "Condition / health", "Agreed value ($)"], n: 6, widths: [40, 10, 30, 20] },
      { t: "checks", label: "Payout", opts: ["Store credit ____%", "Cash ____%"] },
      { t: "line", label: "Consignment period (days)", half: true }, { t: "line", label: "If unsold: ☐ Return  ☐ Donate  ☐ Reprice", half: true },
      { t: "terms", text: "Quarantine acknowledgment: live animals will be quarantined by the store for ______ days before sale. The store may refuse or return any animal that shows signs of illness or parasites. The consignor confirms all animals are legal to own and sell locally." }
    ],
    sigs: ["Consignor signature", "Store signature"] },
  { id: "landlord", short: "Landlord Letter", title: "Responsible Keeper Letter to My Landlord",
    sub: "A polite one-page letter for renters. Fill it in, sign it, and attach a photo of the setup.",
    rows: [
      { t: "line", label: "Date", half: true }, { t: "line", label: "Unit / address", half: true },
      { t: "line", label: "Dear (landlord or property manager)" },
      { t: "text", text: "I'd like to keep a small, quiet pet in my unit and want to show how I'll keep it safe, clean and responsible." },
      { t: "line", label: "Pet & species", half: true }, { t: "line", label: "Tank or enclosure size", half: true },
      { t: "checklist", items: ["Tank sits on a rated stand with a waterproof leak-prevention mat underneath", "Filter and heater on a GFCI outlet with drip loops", "Zero odour: weekly cleaning and a living clean-up crew (no smell beyond the room)", "Zero noise: no barking, chirping or singing; filter hum is quieter than a fridge", "Never released outdoors; I have a rehoming plan if I move", "I'll repair any damage, and my renter's insurance covers water damage"] },
      { t: "line", label: "Renter's insurance company & policy #" },
      { t: "lines", label: "Anything else you'd like to know", n: 2 },
      { t: "text", text: "Thank you for considering my request. I'm happy to show you the setup anytime." }
    ],
    sigs: ["Tenant signature & phone", "Landlord approval (optional)"] },
  { id: "promise", short: "Kid's Pet Promise", title: "My Pet Promise ★",
    sub: "Before we bring a pet home, I promise to help take care of it. My grown-up and I agree on my jobs.",
    rows: [
      { t: "line", label: "My name", half: true }, { t: "line", label: "My age", half: true },
      { t: "line", label: "The pet we want", half: true }, { t: "line", label: "Its name (if we know!)", half: true },
      { t: "table", cols: ["My job", "How often", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"], n: 6, widths: [34, 16, 7, 7, 7, 7, 7, 7, 8] },
      { t: "checklist", items: ["I'll wash my hands with soap after touching the pet, tank or water", "I'll be gentle and quiet near my pet", "I'll tell a grown-up if my pet looks sick, hurt, or stops eating", "I'll never let my pet go outside or into a pond or creek"] },
      { t: "lines", label: "Why I want this pet (draw or write!)", n: 3 }
    ],
    sigs: ["My signature", "Grown-up signature"] },
  { id: "waterlog", short: "Water-Test Log", title: "Water-Test & Maintenance Log",
    sub: "Aim for: Ammonia 0 · Nitrite 0 · Nitrate under 20–40 ppm · pH and temperature steady for your species.",
    rows: [
      { t: "line", label: "Tank name / size", half: true }, { t: "line", label: "Target temp & pH", half: true },
      { t: "table", cols: ["Date", "Temp", "pH", "Ammonia", "Nitrite", "Nitrate", "Water change %", "Notes"], n: 16, widths: [11, 9, 8, 11, 10, 10, 13, 28] },
      { t: "lines", label: "Filter cleaned (dates)", n: 1 }
    ],
    sigs: ["Keeper", "Checked by"] },
  { id: "moving", short: "Moving-Day Checklist", title: "Moving-Day & Transport Checklist",
    sub: "Keep pets warm, dark, calm and secure—and move them last out, first in.",
    rows: [
      { t: "line", label: "Moving date", half: true }, { t: "line", label: "Travel time", half: true },
      { t: "checklist", items: ["2–3 days before: skip feeding reptiles (fasting prevents regurgitation); fish skip 1 day", "Fish & shrimp: bag in tank water (⅓ water, ⅔ air), double-bag, box them in an insulated cooler", "Filter media: seal it wet in tank water so the good bacteria survive (move within a few hours)", "Plants: wrap in wet newspaper inside a bag", "Tank: drain completely—never move a tank with water or gravel in it", "Snakes: breathable cloth snake bag, knotted, inside a ventilated tub", "Lizards & frogs: ventilated tub with damp paper towel; frogs kept moist", "Inverts: deli cups with damp paper towel, padded so they don't roll", "Cold weather: insulated cooler + wrapped heat pack (never touching the animal)", "Arrival: set up heat and water first, then animals; test water before adding fish"] },
      { t: "lines", label: "Notes (who carries what, emergency vet near the new home)", n: 3 }
    ],
    sigs: ["Packed by", "Checked by"] }
];

// ==========================================
// CLEAN-UP CREW (CUC) SELECTOR — Is It Safe? → Soil
//   hum: arid | moderate | tropical   size: s (jar–10 gal) | m (20–40 gal) | l (4×2×2 ft+)
//   pets: plants | geckofrog | snake | millipede
// ==========================================
const CUC = [
  { name: "Temperate white springtails", kind: "Springtail", hum: ["moderate", "tropical"], size: ["s", "m", "l"], pets: ["plants", "geckofrog", "snake", "millipede"], note: "The all-round mold eater. Safe with every pet; needs damp soil." },
  { name: "Tropical pink or silver springtails", kind: "Springtail", hum: ["tropical"], size: ["s", "m", "l"], pets: ["plants", "geckofrog", "snake", "millipede"], note: "Love warm, very humid tanks like dart frog and crested gecko setups." },
  { name: "Dwarf white isopods", kind: "Isopod", hum: ["moderate", "tropical"], size: ["s", "m"], pets: ["plants", "geckofrog", "millipede"], note: "Tiny, gentle and fast-breeding. The safest isopod with frogs, small geckos and millipedes." },
  { name: "Powder orange or powder blue isopods", kind: "Isopod", hum: ["arid", "moderate"], size: ["s", "m", "l"], pets: ["plants", "geckofrog", "snake"], note: "Handle drier tanks if one corner stays damp. Good for leopard geckos and snakes." },
  { name: "Giant canyon isopods", kind: "Isopod", hum: ["moderate"], size: ["m", "l"], pets: ["plants", "snake"], note: "Big, slow and hardy—great show isopods for larger snake and lizard tanks." },
  { name: "Dairy cow isopods", kind: "Isopod", hum: ["arid", "moderate"], size: ["m", "l"], pets: ["plants", "snake"], note: "Strong cleaners but protein-hungry. Keep away from molting millipedes and small amphibians." }
];
const CUC_LABELS = { hum: { arid: "Arid", moderate: "Moderate", tropical: "Tropical" }, size: { s: "Jar–10 gal", m: "20–40 gal", l: "4×2×2 ft+" }, pets: { plants: "Plants only", geckofrog: "Gecko / Frog", snake: "Snake", millipede: "Millipede" } };

// Rockhounding & mineral ID basics (Is It Safe? → Rocks)
const ROCK_ID = [
  ["Limestone", "Fizzes with vinegar", "Soft (≈3)—a steel nail scratches it", "Raises pH and hardness. Keep out of soft-water tanks and bioactive soil."],
  ["Granite", "No fizz", "Hard (≈6–7)—a nail won't scratch it", "Usually inert. Skip pieces with rusty or shiny metallic flecks."],
  ["Quartzite", "No fizz", "Very hard (≈7)—scratches glass", "Inert and safe. Smooth edges first for fins and bellies."],
  ["Slate", "No fizz", "Soft–medium (≈3–4)—splits in flat layers", "Usually inert; great for basking tiles. Check for gold-coloured pyrite specks."],
  ["Basalt", "No fizz", "Hard (≈6)—a nail won't scratch it", "Inert and heavy. Rough—avoid sharp pieces with thin-scaled snakes."]
];

// ==========================================
// BIOACTIVE ECOSYSTEM PARTNERS — per species
//   cuc: clean-up crew (springtails/isopods on land; snails/shrimp in water)
//   plants: 2–3 safe live plants · hard: natural hardscape
//   Zero-Bug quiz setting hides "cuc" and shows plants + hardscape only
// ==========================================
const ECO = {
  betta:      { cuc: ["Nerite snails"], plants: ["Anubias", "Java fern", "Floating salvinia (resting leaves)"], hard: ["Smooth river stone", "Soaked driftwood"] },
  shrimp:     { cuc: ["Nerite snails"], plants: ["Java moss", "Bucephalandra", "Subwassertang"], hard: ["Dragon stone", "Spiderwood or cholla"] },
  whitecloud: { cuc: ["Nerite snails"], plants: ["Java fern", "Anubias", "Hornwort"], hard: ["River stone", "Driftwood"] },
  platy:      { cuc: ["Nerite or mystery snails"], plants: ["Hornwort", "Java fern", "Amazon frogbit"], hard: ["River stone", "Driftwood"] },
  corydoras:  { cuc: ["Nerite snails"], plants: ["Java fern (on wood)", "Anubias", "Cryptocoryne"], hard: ["Smooth sand", "Rounded driftwood"] },
  axolotl:    { cuc: [], cucNote: "No tankmates—axolotls eat snails and shrimp.", plants: ["Java fern", "Anubias", "Hornwort (floating)"], hard: ["Large smooth stones (too big to swallow)", "Soaked driftwood"] },
  pacman:     { cuc: ["Temperate white springtails"], plants: ["Pothos", "Fittonia", "Bird's nest fern"], hard: ["Cork bark flat", "Leaf litter (oak, magnolia)"] },
  whites:     { cuc: ["Temperate white springtails", "Dwarf white isopods"], plants: ["Pothos", "Snake plant", "Dracaena"], hard: ["Cork branches", "Grapevine"] },
  crestie:    { cuc: ["Tropical springtails", "Dwarf white isopods"], plants: ["Pothos", "Bromeliad", "Peperomia"], hard: ["Cork tubes", "Mopani branches"] },
  leopard:    { cuc: ["Powder orange isopods (damp corner)", "Springtails under the humid hide"], plants: ["Haworthia", "Aloe (spineless)", "Echeveria"], hard: ["Slate tiles", "Flat river stone"] },
  bearded:    { cuc: ["Powder orange or dairy cow isopods (some become snacks)"], plants: ["Spineless prickly pear", "Haworthia", "Echeveria"], hard: ["Slate basking stack (glued)", "Mopani or grapevine"] },
  blueskink:  { cuc: ["Dairy cow or giant canyon isopods", "Springtails"], plants: ["Snake plant", "Pothos (out of reach)", "Spider plant"], hard: ["Cork round", "Flat river stone"] },
  cornsnake:  { cuc: ["Powder orange isopods", "Springtails"], plants: ["Snake plant", "Pothos", "Spider plant"], hard: ["Cork bark hides", "Smooth river stone (no lava rock)"] },
  ballpython: { cuc: ["Giant canyon or dairy cow isopods", "Springtails"], plants: ["Snake plant", "Pothos", "ZZ plant"], hard: ["Cork rounds", "Stones set on the floor (never stacked loose)"] },
  isopods:    { cuc: ["Temperate white springtails"], plants: ["Pillow moss", "Fittonia", "Creeping fig (out of soil reach)"], hard: ["Rotting hardwood", "Cork bark", "Oak leaf litter"] },
  curlyhair:  { cuc: ["Temperate white springtails only (isopods can bother a molting tarantula)"], plants: ["Pothos cutting", "Snake plant (small)"], hard: ["Cork bark hide", "Flat stone"] },
  adf:        { cuc: ["Nerite snails"], plants: ["Anubias", "Java fern", "Amazon frogbit"], hard: ["Smooth sand", "Driftwood caves"] },
  snails:     { cuc: ["Cherry shrimp (adults)"], plants: ["Anubias", "Java moss", "Hornwort"], hard: ["River stone", "Driftwood", "Crushed coral pouch (calcium)"] },
  dartfrog:   { cuc: ["Tropical springtails", "Dwarf white isopods"], plants: ["Bromeliads", "Pothos", "Peperomia"], hard: ["Cork background", "Leaf litter", "Mopani branches"] },
  jumper:     { cuc: ["Temperate white springtails only"], plants: ["Pothos cutting", "Small fern"], hard: ["Cork branch", "Twigs (baked)"] },
  garter:     { cuc: ["Powder orange isopods", "Springtails"], plants: ["Pothos", "Spider plant", "Snake plant"], hard: ["Flat river stone", "Cork bark"] },
  millipede:  { cuc: ["Springtails", "Dwarf white isopods (gentle)"], plants: ["Pillow moss", "Fittonia"], hard: ["Rotting hardwood", "Oak & maple leaf litter", "Cork bark"] }
};

// First 48 hours, by group (Living With It)
const FIRST48 = {
  water: ["Float the bag 15 min, then mix tank water in slowly over 15–30 min (shrimp and snails: drip-acclimate 45–60 min).", "Net the animals in—don't pour bag water into your tank.", "Keep the tank light off for Day 1 and don't feed until Day 2.", "Test the water on Day 2 (ammonia and nitrite should read 0)."],
  snake: ["Place it in its hide and leave it alone for 7 days—no handling.", "Check temps from outside the glass; keep the room calm and quiet.", "Offer the first meal after 5–7 days, then start the handling ladder.", "Refusing the first meal is common—wait a week and try again."],
  herp: ["Let it settle with minimal disturbance for 3–7 days.", "Keep heat on as normal, but keep bright display lights dim on Day 1.", "Offer a small meal after 2–3 days; mist and refresh water as usual.", "Wash hands after every check (Salmonella)."],
  bug: ["Let it settle—don't dig in the soil or poke hides.", "Mist lightly and offer the first meal after 1–2 days.", "Remove uneaten food within 24 hours.", "Keep the lid on—new arrivals explore."]
};

// Dead or just molting? (Is It Safe?)
const MOLT = [
  ["Shrimp", "A clear, empty shrimp-shaped shell is a molt, not a death. Leave it—shrimp eat it for minerals. A white ring behind the head, or many deaths in a day, means test your water."],
  ["Isopods", "They molt in two halves (back first, then front), so a half-white isopod is normal. Leave the shed skin—they eat it."],
  ["Tarantulas & jumping spiders", "Lying on its back or sealed in a web is usually molting. Never touch, feed or disturb it, and don't toss the old skin for a week—it may still be soft underneath."],
  ["Millipedes", "Vanishing underground for weeks is often a molt. Don't dig them up."],
  ["Snakes", "Cloudy blue eyes and dull skin mean a shed is coming in 4–10 days. Raise humidity, skip handling, and don't panic if it refuses food."]
];

// Winter power-outage go-bag (outage plan + emergency card)
const GOBAG = ["Battery-operated air pump", "Spare batteries (D-cells or whatever your pump uses)", "40-hour shipping heat packs", "Insulated foam box or cooler", "Water conditioner (for top-ups)"];

// ==========================================
// ECOSYSTEM & SENSORY VIBE QUIZ (Pick a Pet → Match an Ecosystem)
//   vibe: visual | flow | earth | busy     element: water | plants | land | hybrid
//   care: 0 zero-chore · 1 low-chore · 2 active      fauna: none | optional | needed
//   senses: plain-English tags shown on the result    go: species ids, or "jar"
// ==========================================
const BLUEPRINTS = [
  { name: "Sealed Moss Jar (Mossarium)", vibe: ["earth", "visual"], element: ["plants"], care: 0, fauna: "none", level: "Kid-Easy", senses: ["Sight", "Smell", "Calm focus"], why: "Soft green cushions, tiny water droplets and the damp-soil smell of a forest floor—all in your hand.", go: "jar" },
  { name: "Sealed Bottle Garden", vibe: ["visual"], element: ["plants"], care: 0, fauna: "none", level: "Kid-Easy", senses: ["Sight", "Calm focus"], why: "A self-watering world you watch slowly cloud, rain and clear—nature's own pace, no screen.", go: "jar" },
  { name: "Marimo Jar", vibe: ["visual", "flow"], element: ["water"], care: 0, fauna: "none", level: "Kid-Easy", senses: ["Sight", "Calm focus"], why: "Velvety green spheres in cool, clear water—simple, still and quietly alive.", go: "jar" },
  { name: "Stone & Succulent Bowl (open terrarium)", vibe: ["earth"], element: ["land"], care: 0, fauna: "none", level: "Kid-Easy", senses: ["Touch", "Sight", "Temperature"], why: "Smooth, sun-warmed stones and sculpted plants you can touch—grounding and almost care-free.", go: "jar" },
  { name: "Iwagumi Aquascape", vibe: ["visual"], element: ["water"], care: 1, fauna: "optional", level: "Beginner+", senses: ["Sight", "Calm focus"], why: "Minimal stones and a carpet of green—open space for the eyes to rest. Add shrimp if you like.", go: ["shrimp", "snails"] },
  { name: "Walstad (Dirted) Planted Tank", vibe: ["visual", "earth"], element: ["water"], care: 1, fauna: "optional", level: "Beginner", senses: ["Sight", "Calm focus"], why: "A low-tech jungle where plants do the filtering—slow growth and gentle movement.", go: ["betta", "snails", "shrimp"] },
  { name: "Nature Aquascape (driftwood forest)", vibe: ["visual", "flow"], element: ["water"], care: 1, fauna: "optional", level: "Beginner", senses: ["Sight", "Sound", "Calm focus"], why: "Driftwood branches, swaying plants and a soft filter trickle—like a stream bank at eye level.", go: ["whitecloud", "corydoras"] },
  { name: "Riparium (shoreline garden)", vibe: ["flow", "visual"], element: ["hybrid"], care: 1, fauna: "optional", level: "Beginner+", senses: ["Sound", "Sight", "Smell"], why: "Plants grow up out of the water's edge while it ripples below—the sound and green of a riverbank.", go: ["whitecloud", "snails"] },
  { name: "Paludarium (land + water)", vibe: ["flow", "busy"], element: ["hybrid"], care: 2, fauna: "needed", level: "Intermediate", senses: ["Sound", "Sight", "Temperature"], why: "A waterfall, pool and mossy land in one tank—warm, humid and full of things to notice.", go: ["dartfrog", "whites"] },
  { name: "Bioactive Arboreal Vivarium", vibe: ["busy", "visual"], element: ["plants"], care: 2, fauna: "needed", level: "Intermediate", senses: ["Sight", "Smell", "Calm focus"], why: "A tall living rainforest with climbers, misted leaves and a clean-up crew working underneath.", go: ["crestie", "dartfrog", "whites"] },
  { name: "Arid Bioactive Desert", vibe: ["earth", "busy"], element: ["land"], care: 1, fauna: "needed", level: "Beginner", senses: ["Temperature", "Sight", "Touch"], why: "Warm basking rocks, sandy soil and sculpted succulents—dry warmth you can feel through the glass.", go: ["leopard", "garter"] },
  { name: "Isopod & Millipede Bin", vibe: ["busy", "earth"], element: ["land"], care: 1, fauna: "needed", level: "Kid-Easy", senses: ["Smell", "Touch", "Calm focus"], why: "Rotting wood, leaf litter and tiny recyclers at work—the earthy smell of a woodland floor.", go: ["isopods", "millipede"] },
  { name: "Jumping Spider Micro-Vivarium", vibe: ["busy"], element: ["plants"], care: 1, fauna: "needed", level: "Beginner", senses: ["Sight", "Calm focus"], why: "A tiny daytime hunter that watches you back—surprisingly charming to observe.", go: ["jumper"] },
  { name: "Formicarium + Outworld (ant farm)", vibe: ["busy"], element: ["land"], care: 1, fauna: "needed", level: "Beginner+", senses: ["Sight", "Calm focus"], why: "Watching a colony dig, carry and build is endlessly absorbing. Keep only native ants, and never ship queens across borders.", go: "words" }
];
const ECO_LABELS = {
  vibe: { visual: "Visual Calm", flow: "Gentle Sound & Flow", earth: "Earth & Texture", busy: "Busy & Fascinating" },
  element: { water: "Water", plants: "Plants & Moss", land: "Land & Wood", hybrid: "Water + Land" },
  care: { 0: "Zero-chore (monthly check)", 1: "Low-chore (weekly)", 2: "Active (daily)" },
  fauna: { none: "Plants & Stones Only", tiny: "Open to Tiny Creatures" }
};

// ==========================================
// ENCLOSURE & "-ARIUM" GUIDE (Hobby Dictionary) — 42 styles in 5 groups
// ==========================================
const ENCLOSURE_GROUPS = { aquatic: "Aquatic", plants: "Plants & Hybrids", herp: "Reptiles & Amphibians", inverts: "Insects & Inverts", fun: "Institutional & Historical" };
const ENCLOSURES = [
  ["aquatic", "Aquarium", "A water-filled glass tank for fish, shrimp, snails and plants—the 'parent' word for every water setup."],
  ["aquatic", "Nature Aquascape", "A planted tank styled like a natural landscape, usually with driftwood and stone."],
  ["aquatic", "Iwagumi", "A Japanese style with a few carefully placed stones and a low carpet of plants."],
  ["aquatic", "Dutch Aquarium", "A dense 'underwater flower garden' of stem plants in neat, colourful rows."],
  ["aquatic", "Biotope", "Recreates one real place—same water, plants and fish as a specific river or lake."],
  ["aquatic", "Reef Tank", "Saltwater with live corals. Advanced: needs precise water chemistry and strong lighting."],
  ["aquatic", "Brackish Tank", "Slightly salty water, like a river mouth—for species such as bumblebee gobies."],
  ["aquatic", "Nano Tank", "A small tank (usually under 10 gal)—popular for shrimp. Small water changes quickly, so keep it stable."],
  ["aquatic", "Refugium", "A side section with plants or algae that soaks up waste—mostly used with saltwater tanks."],
  ["aquatic", "Walstad (Dirted) Tank", "A low-tech planted tank on a soil layer, where plants do most of the filtering."],
  ["aquatic", "Coldwater Tank", "An unheated tank for room-temperature species like White Cloud Minnows (goldfish need far bigger tanks)."],
  ["plants", "Closed Terrarium", "A sealed glass garden that recycles its own water—very low care."],
  ["plants", "Open Terrarium", "An open glass garden for succulents, air plants or stone—needs more watering, less humidity."],
  ["plants", "Bottle Garden", "A closed terrarium built inside a bottle—planted with long tools through the neck."],
  ["plants", "Mossarium", "A moss-only terrarium, often a simple jar—great for beginners."],
  ["plants", "Orchidarium", "A humid, airy glass case built for small orchids, often with a fan."],
  ["plants", "Wardian Case", "The 1830s glass case that first let living plants travel by ship—the ancestor of terrariums."],
  ["plants", "Vivarium", "Any enclosure with living animals and plants together (vivus = alive)."],
  ["plants", "Paludarium", "Part land, part water, often with a waterfall—for frogs, crabs or fish."],
  ["plants", "Riparium", "Shoreline plants growing up out of water, with the roots below the surface."],
  ["plants", "Aquaterrarium", "A tank split roughly half water, half land—another name close to paludarium."],
  ["herp", "Herpetarium", "A place (often a zoo building) for keeping reptiles and amphibians."],
  ["herp", "Serpentarium", "A collection or building dedicated to snakes."],
  ["herp", "Bioactive Terrarium", "A reptile or frog home with live plants, soil life and a clean-up crew that recycles waste."],
  ["herp", "Screen / Mesh Enclosure", "Mostly mesh walls for airflow—used for chameleons and some tree-dwelling lizards."],
  ["herp", "Rain Chamber", "A misting enclosure that simulates rainfall, often used to trigger frog breeding."],
  ["herp", "Tub / Rack System", "Stacked plastic tubs on heated shelves—common with snake breeders. Simple, but offers little to watch."],
  ["herp", "Arboreal Vivarium", "A tall enclosure for climbing species like crested geckos and tree frogs."],
  ["herp", "Tortoise Table", "A wide, open-top indoor pen for tortoises (they need floor space, not height)."],
  ["inverts", "Formicarium (Ant Farm)", "A nest where you can watch an ant colony. Keep native species only—shipping queens across borders is regulated."],
  ["inverts", "Outworld", "The open feeding area attached to a formicarium, where ants forage."],
  ["inverts", "Insectarium", "A place or enclosure for keeping and displaying insects."],
  ["inverts", "Butterfly Habitat", "A mesh pop-up for raising caterpillars. Raise local species only and release where you found them, if allowed."],
  ["inverts", "Critter Carrier", "A small ventilated plastic box—good for transport or a quick temporary home, not long-term housing."],
  ["inverts", "Insect / Bee Hotel", "An outdoor shelter of tubes and wood for wild solitary bees. Replace or clean the tubes yearly."],
  ["inverts", "Termitarium", "A termite colony display—for museums and research only. Never keep termites at home (they damage buildings)."],
  ["inverts", "Isopod Bin", "A shoebox-sized home for an isopod colony—soil, leaf litter and rotting wood."],
  ["fun", "Oceanarium", "A large public aquarium with ocean animals."],
  ["fun", "Dolphinarium", "A facility with pools for dolphins—now debated for animal welfare."],
  ["fun", "Reptilarium", "A public reptile house or exhibit."],
  ["fun", "Glirarium", "An ancient Roman clay jar for keeping (and fattening) edible dormice—pure history!"],
  ["fun", "Herbarium", "A library of pressed, dried plants used by scientists—not living at all."]
];

// Sick, swamped or low-energy? (Living With It)
const BARE_MIN = {
  water: "Glance at the heater temperature and filter flow. Healthy adult fish and shrimp can safely go 3–5 days without food—underfeeding is far safer than an ammonia spike from overfeeding.",
  herp: "Check heat and thermostats are on and water bowls aren't dry. Adult snakes can wait an extra week or two between meals; humid frogs and geckos just need a 10-second mist (or a damp moss hide).",
  bug: "Built to coast: established bioactive tanks, isopods, springtails, inverts and sealed moss jars are fine for 1–2 weeks—just make sure they aren't bone-dry.",
  care: "Babies, juveniles and dart frogs still need regular meals—ask a friend to feed them if you can't."
};

// ==========================================
// ROOM & AIR CHECK (Pick a Pet → Room & Air) — environmental awareness only, not medical advice
//   Sources: Health Canada radon guideline (200 Bq/m³, 3-month test, act within 1 year);
//   US EPA radon action level (4 pCi/L ≈ 150 Bq/m³; consider fixing at 2–4 pCi/L);
//   Health Canada residential CO₂ long-term limit (1000 ppm, 24-hour average).
// ==========================================
const ROOM_Q = [
  { key: "floor", type: "one", q: "Where is this room?", opts: [["basement", "Finished basement"], ["ground", "Ground floor"], ["upper", "Upper floor"]] },
  { key: "radon", type: "one", q: "Has your home had a radon test?", opts: [["long", "Yes, a long-term test (3+ months)"], ["short", "Only a short test (a few days)"], ["never", "Never / not sure"]] },
  { key: "meters", type: "many", q: "Which meters do you have in this room?", opts: [["hygro", "Thermometer + humidity meter"], ["co2", "CO₂ monitor"], ["pm", "Particle (PM2.5) or VOC meter"], ["none", "None yet"]] },
  { key: "stuffy", type: "one", q: "Does the room feel stuffy or stale by afternoon?", opts: [["often", "Often"], ["some", "Sometimes"], ["rarely", "Rarely"]] },
  { key: "materials", type: "many", q: "What are the main surfaces near where you'd keep a tank or plants?", opts: [["glass", "Glass"], ["stone", "Stone or ceramic"], ["wood", "Solid wood"], ["resin", "Fully cured resin"], ["board", "Particleboard / MDF (new or chipped)"], ["plastic", "Soft plastics or vinyl"]] },
  { key: "sense", type: "many", q: "Light and sound in this room:", opts: [["glare", "Harsh overhead glare"], ["flicker", "Flickering light"], ["hum", "Fan, furnace or fridge hum"], ["leak", "Light leaking in at night"], ["calm", "None of these"]] },
  { key: "power", type: "many", q: "Power and water near the spot:", opts: [["noloop", "Cords without drip loops"], ["floorbar", "Power bar on the floor"], ["nogfci", "No GFCI outlet nearby"], ["ok", "All set up safely"]] },
  { key: "users", type: "many", q: "Who uses this room?", opts: [["kids", "Young kids"], ["older", "Older adults"], ["sensory", "Sensory-sensitive people"], ["allergy", "Allergies or asthma"], ["pets", "Cats or dogs"]] }
];
const ROOM_FIX = {
  radonTest: { pri: 100, title: "Test for radon (3-month test)", ca: "Radon is an invisible, odourless gas from the ground, and basements and ground floors are where it collects. Health Canada recommends a long-term test of at least 3 months, ideally in fall or winter. If the result is above 200 Bq/m³, plan to lower it within 1 year with a C-NRPP certified professional.", us: "Radon is an invisible, odourless gas from the ground, and basements and ground floors are where it collects. The US EPA recommends fixing your home at 4 pCi/L or higher, and considering it at 2–4 pCi/L. A long-term test gives the truest year-round average." },
  radonLong: { pri: 90, title: "Follow up the short radon test with a long-term one", ca: "Health Canada says short tests aren't enough to decide on fixes—use a 3-month test in fall or winter.", us: "A short test is a good start; follow up with a second test or a long-term test before deciding on fixes, as the EPA advises." },
  co2: { pri: 70, title: "Get fresh air flowing (and consider a CO₂ monitor)", ca: "Stuffy afternoons usually mean the room needs more ventilation. Health Canada uses 1,000 ppm CO₂ over 24 hours as a sign of adequate ventilation. Plants don't fix this—open a window, run the HRV/ERV or bathroom fan, or leave the door open.", us: "Stuffy afternoons usually mean the room needs more ventilation. Many guidelines use about 1,000 ppm CO₂ as a sign to air the room out. Plants don't fix this—open a window, run a fan, or leave the door open." },
  meters: { pri: 60, title: "Add a digital thermometer + humidity meter", ca: "It's the cheapest way to see your room: 30–50% humidity is a comfortable range for most homes, and it tells you before winter air dries out frogs and moss.", us: "It's the cheapest way to see your room: 30–50% humidity is a comfortable range for most homes, and it tells you before winter air dries out frogs and moss." },
  power: { pri: 80, title: "Make the power spot water-safe", ca: "Add drip loops, lift power bars off the floor, and use a GFCI outlet or GFCI power bar before any tank goes in.", us: "Add drip loops, lift power bars off the floor, and use a GFCI outlet or GFCI power bar before any tank goes in." },
  board: { pri: 50, title: "Swap or seal particleboard near the setup", ca: "New or chipped particleboard and MDF can give off formaldehyde, and they swell when wet. Put a glass, stone or ceramic tray under tanks and jars, and air new furniture out well.", us: "New or chipped particleboard and MDF can give off formaldehyde, and they swell when wet. Put a glass, stone or ceramic tray under tanks and jars, and air new furniture out well." },
  plastic: { pri: 30, title: "Choose glass, stone and ceramic for new pieces", ca: "Lasting natural materials are easy to clean, don't off-gas and outlive cheap plastics.", us: "Lasting natural materials are easy to clean, don't off-gas and outlive cheap plastics." },
  light: { pri: 40, title: "Soften the light", ca: "Swap flickering bulbs, add a warm lamp instead of harsh overhead light, and tape over glowing standby lights for better sleep.", us: "Swap flickering bulbs, add a warm lamp instead of harsh overhead light, and tape over glowing standby lights for better sleep." },
  hum: { pri: 20, title: "Quiet the hum", ca: "Rubber feet under pumps and a few centimetres away from the wall stop vibration. Keep tanks off speakers and appliances.", us: "Rubber feet under pumps and a few inches away from the wall stop vibration. Keep tanks off speakers and appliances." }
};
const ROOM_BIOPHILIC = [
  "Put living green at eye level from where you sit most—it's what you'll notice.",
  "Mix textures: one smooth stone, one piece of real wood, one glass vessel.",
  "Use daylight first; add a warm lamp in the evening and keep tank lights on a timer.",
  "Leave empty space around the setup so the eye can rest.",
  "Start with a plant or moss jar before adding animals."
];
const ROOM_ACCESS = {
  kids: ["Lidded, tip-proof setups out of reach of small hands", "No reptiles or amphibians in homes with kids under 5 (health agencies' advice)", "Picture-based care cards"],
  older: ["Eye-level shelves, no bending", "Lightweight jars and trays—no heavy water lifting", "Large-print care log and long-reach tools"],
  sensory: ["Sealed moss jars: no smell, no noise", "Sponge filters (quiet) and dimmable warm lights", "Gloves and tongs so no bare-hand contact is needed"],
  allergy: ["Skip feeder insects and dusty substrates", "Closed jars over open soil if mold bothers you", "Wash hands and air the room after tank work"],
  pets: ["Heavy, latched lids—cats fish and dogs bump stands", "Cords behind furniture", "Tank stand away from walkways"]
};

// ==========================================
// WHAT'S MISSING IN MY SETUP? (Plan & Shop gap check) — weights add to 100 per setup
// ==========================================
const GAP_AUDIT = {
  terrarium: { label: "Terrarium or moss jar", items: [
    ["Drainage layer (LECA or gravel) + mesh barrier", 20, "Add 2–5 cm of LECA or gravel with mesh on top so roots never sit in standing water."],
    ["Clean-up crew (springtails)", 20, "Add springtails to eat mold—skip isopods if a molting pet lives there."],
    ["Leaf litter cover", 15, "Layer baked, untreated leaves to hold humidity steady."],
    ["About 20% horticultural charcoal in the soil", 15, "Mix rinsed charcoal into the soil to help with odour and give microfauna hiding spots."],
    ["Digital thermometer + humidity meter", 15, "Swap dial gauges for a digital probe near the soil."],
    ["Light timer + drip-safe cords", 15, "Put lights on a 6–10 hour timer and loop cords below the outlet."] ] },
  vivarium: { label: "Reptile or amphibian vivarium", items: [
    ["Every heat source on a thermostat", 22, "Never run heat mats or bulbs straight from the wall."],
    ["Checked warm and cool sides", 20, "Confirm both ends with a digital probe and a temp gun."],
    ["2 snug hides + 1 humid hide", 18, "Add hides at both ends plus a damp moss hide for clean sheds."],
    ["Clean-up crew + leaf litter", 15, "Keep one damp area so isopods and springtails don't dry out."],
    ["Right UVB for the species, with a replace-by date", 15, "Check mesh isn't blocking it and write the swap date on the fixture."],
    ["Locking lid + feeding/shed log", 10, "Check latches weekly and keep the 10-meal log nearby."] ] },
  aquarium: { label: "Aquarium", items: [
    ["Cycled filter (never rinsed in tap water)", 24, "Keep ammonia and nitrite at 0; swish the sponge only in old tank water."],
    ["Liquid test kit", 18, "Test ammonia, nitrite, nitrate and hardness before adding animals."],
    ["Copper-free fertilizer and meds (if shrimp or snails)", 16, "Check labels for copper (Cu)."],
    ["Fitted lid", 14, "Stops jumpers and cuts evaporation."],
    ["Water-change kit: siphon + bucket", 14, "A dedicated kit makes a 25% change a 10-minute job."],
    ["Drip loops + right-size heater", 14, "Loop every cord and match heater watts to tank size."] ] },
  paludarium: { label: "Paludarium or riparium", items: [
    ["Waterproof land/water divider + filter", 22, "Stops soil washing into the water."],
    ["Easy access to the pump", 18, "A hatch or front access keeps flow from stalling."],
    ["Shoreline plants at the waterline", 18, "Emergent plants soak up extra nutrients."],
    ["Gentle ramp out of the water", 16, "Frogs and crabs need an easy, non-slip exit."],
    ["Mineral-free top-off water", 14, "Top up with distilled or RO water to avoid mineral build-up."],
    ["GFCI outlet + drip loops on every pump", 12, "Water and power sit closest together here."] ] },
  inverts: { label: "Ant, isopod or invert setup", items: [
    ["Escape barrier checked", 25, "Inspect corners, lids and portals for tiny gaps."],
    ["Moisture zone + dry zone", 20, "Give a damp side and a drier side so they can choose."],
    ["Separate feeding/waste area", 18, "Keeps the nest or main bin clean."],
    ["Fine ventilation mesh", 17, "Lets air through without letting tiny workers out."],
    ["Out of direct sun and off radiators", 20, "Glass heats fast in a sunbeam."] ] }
};
const GAP_ENERGY = {
  low: "Bare-Minimum Mode: a 2-minute check of heat, flow and water. Healthy adult fish and shrimp can skip food for 3–5 days; never guilt-clean all the filter media at once.",
  steady: "Keep one 15-minute weekend reset (25–30% water change or mist + glass wipe) and put lights on timers.",
  active: "Put your energy into observation logs, trimming and leaf-litter checks—not tearing down substrate, which resets the good microbes."
};

// ==========================================
// SNAKE REALITY CHECK (Pick a Pet) — sizes are typical adult ranges and vary
// ==========================================
const SNAKE_CHECK = [
  ["Garter snakes", "Several kinds are kept, including captive-bred checkered and plains garters. Some wild subspecies are protected, so never collect one. Same-sex, same-size groups can share a large tank with a hide each, but feed them apart—they grab the same food.", "About 60–100 cm · group possible with care"],
  ["Ball python", "Calm, but a long commitment (20–30+ years). Females grow noticeably larger than males. Always keep alone—cohabiting causes stress and feeding problems.", "Males about 90 cm, females about 120–150 cm · solo"],
  ["Corn snake", "Our top beginner snake: hardy, curious and active. Keep one per enclosure.", "About 120–150 cm · solo"],
  ["Bullsnake", "Big, strong and often dramatic when startled—loud hissing and puffing. Rewarding for experienced keepers, not a starter. Adults need a large enclosure.", "Often 120–180 cm, sometimes more · solo"],
  ["Japanese rat snake", "Active climber that likes cooler temperatures than most pet snakes. Needs height and room to explore. Check local rules.", "About 120–180 cm · solo"],
  ["Russian rat snake", "Hardy, cold-tolerant climber with a natural winter slowdown. Active and big—plan the adult enclosure before buying.", "About 120–180 cm · solo"]
];
const SNAKE_NOTES = ["Sexing (probing or popping) should only be done by a vet or experienced breeder.", "Females of many species grow larger; plan the enclosure for the bigger size.", "\"They seem fine together\" is not proof—most snakes are solitary and stress quietly."];

// ==========================================
// WINTER BLACKOUT KIT (Living With It + printable breaker-box sheet)
// ==========================================
const WINTER_BLACKOUT_KITS = {
  fish_shrimp: { label: "Fish, shrimp & aquatic frogs",
    mustHave: ["Battery-powered air pump + spare batteries", "Check valve on the airline", "Mylar emergency blanket + tape", "Rigid foam board for cold exterior walls"],
    firstMove: "Stop feeding. Start battery aeration for surface movement and tent a Mylar blanket or towels around the tank (keep the pump and batteries outside it).",
    restartWarning: "After a long outage, check the filter media and test ammonia before feeding—bacteria in a stopped filter can die off and spike ammonia when it restarts." },
  reptiles_amphibians: { label: "Reptiles & land amphibians",
    mustHave: ["Insulated tote or cooler with air holes", "Cloth-wrapped hand warmers or 40–72-hour shipping heat packs", "Digital probe thermometer", "Clean towels"],
    firstMove: "If the room gets cold, move small animals into a vented insulated tote. Wrap warmers in cloth—never against skin or bare glass—and never seal a warmer in an airtight box (it uses oxygen). Skip meals.",
    restartWarning: "Bring the enclosure back to normal temperatures before offering food again." },
  inverts_bioactive: { label: "Inverts, bioactive tanks & moss jars",
    mustHave: ["Extra damp moss", "Spare lid or vent strip", "Backup thermometer", "Blanket or foam panel"],
    firstMove: "Hold misting unless things dry out. Pull jars and tanks away from cold windows and drafts.",
    restartWarning: "Check moisture and airflow once the room warms back up." }
};
const BLACKOUT_GENERAL = ["Hot-water bottles or jugs wrapped in a towel give steady warmth if you can safely heat water—never pour hot water into a tank.", "Put rigid foam behind tanks on cold exterior walls.", "Every fall, do a dry run: test the battery pump, check heat-pack expiry dates, and tape this sheet by the breaker box."];

// ==========================================
// TROUBLESHOOTING CHEAT SHEETS (Local & Used → Printables) — add more anytime
//   system: aquatic | terrarium | reptile | invert     zeroBugSafe: true if no bugs are involved
// ==========================================
const CHEATSHEETS = [
  { id: "cloudy", title: "Cloudy Water", system: "aquatic", zeroBugSafe: true, rows: [
    ["White haze in a new tank", "Bacterial bloom while the filter matures", "Don't change all the water; feed lightly and wait 3–7 days", "Fish gasping or dying"],
    ["Green water", "Too much light or nutrients", "Shorten lights to 6 hours, block window sun, small water changes", "Never, unless fish are gasping"],
    ["Brown or tea-coloured", "Tannins from wood or leaves", "Harmless; use carbon or water changes if you want it clear", "Never"],
    ["Grey or smelly", "Overfeeding or something dead", "Remove leftovers, 25–30% change, test ammonia", "Ammonia above 0 with sick fish"] ] },
  { id: "mold", title: "Mold & Fuzz in a Terrarium", system: "terrarium", zeroBugSafe: false, rows: [
    ["White fuzz on new wood", "Normal mold bloom in the first weeks", "Wipe off, add airflow; springtails eat it", "Never (it passes)"],
    ["Fuzz on leftover food", "Too much food or too wet", "Remove food sooner; feed less", "Never"],
    ["Mushrooms popping up", "Healthy soil fungi fruiting", "Usually harmless; remove if pets might eat them", "If a pet ate one and acts unwell"],
    ["Mold everywhere + bad smell", "Too wet, no airflow", "Open vents, cut misting, remove soggy spots", "Pet has breathing or skin trouble"] ] },
  { id: "shed", title: "Stuck Shed", system: "reptile", zeroBugSafe: true, rows: [
    ["Rings on toes or tail tip", "Humidity too low", "Warm (not hot) shallow soak 10–15 min, then a damp towel", "Toe turns dark or swollen"],
    ["Eye caps left on (snakes)", "Low humidity during shed", "Raise humidity; add a damp moss hide", "Always—never pick at eyes yourself"],
    ["Patchy shed on the body", "Dry air or poor health", "Add a humid hide; check temps", "Repeats every shed"],
    ["Won't shed at all", "Illness, mites or dehydration", "Check for mites and water access", "Overdue with weight loss"] ] },
  { id: "noeat", title: "My Pet Won't Eat", system: "reptile", zeroBugSafe: true, rows: [
    ["New pet, first 1–2 weeks", "Settling-in stress", "Leave it alone; offer food after 5–7 days", "Still refusing after a month"],
    ["Blue eyes or dull skin", "Shed coming", "Wait until after the shed", "Never for this alone"],
    ["Winter slowdown", "Natural seasonal fast", "Weigh weekly; keep temps right", "Losing weight steadily"],
    ["Cool enclosure", "Too cold to digest", "Check warm side with a probe", "Normal temps and still refusing + weight loss"] ] }
];

// ==========================================
// INFOGRAPHIC GALLERY: 13 wings (About › Infographics & Series Gallery)
//   Links only: no Pinterest scripts, widgets or cookies.
//   pinterestUrl: the button stays "Board coming soon" until this is a real https://www.pinterest.com/… board
//   (anything still containing YOUR_HANDLE counts as a placeholder).
//   heroes: the ONLY images shown — list each file you upload to heroDir, e.g.
//     { file: "I-WAT-2-01_cloudy-water.png", alt: "Cloudy water colour guide", code: "WAT.2.01" }
//   The site never scans folders, and images/infographics/ is never stored for offline use.
//   starterCodes: on-site tools that match this wing (see STARTER_LINKS below).
// ==========================================
const GALLERY_SERIES = [
  { id: "BUY", code: "BUY", label: "BUY · Choose & Buy", pinterestUrl: "https://www.pinterest.com/YOUR_HANDLE/buy-choose-and-buy/", heroDir: "images/infographics/BUY/", heroes: [], starterCodes: ["BUY.1.06", "BUY.1.14", "BUY.2.05", "BUY.3.01", "BUY.5.05"] },
  { id: "WAT", code: "WAT", label: "WAT · Water", pinterestUrl: "https://www.pinterest.com/YOUR_HANDLE/wat-water/", heroDir: "images/infographics/WAT/", heroes: [], starterCodes: ["WAT.2.01"] },
  { id: "LND", code: "LND", label: "LND · Land & Soil", pinterestUrl: "https://www.pinterest.com/YOUR_HANDLE/lnd-land-and-soil/", heroDir: "images/infographics/LND/", heroes: [], starterCodes: ["LND.1.11", "LND.2.02", "LND.3.01", "LND.5.01", "LND.5.09"] },
  { id: "CLI", code: "CLI", label: "CLI · Heat & Light", pinterestUrl: "https://www.pinterest.com/YOUR_HANDLE/cli-heat-and-light/", heroDir: "images/infographics/CLI/", heroes: [], starterCodes: ["CLI.4.05", "CLI.4.06"] },
  { id: "FED", code: "FED", label: "FED · Food & Feeders", pinterestUrl: "https://www.pinterest.com/YOUR_HANDLE/fed-food-and-feeders/", heroDir: "images/infographics/FED/", heroes: [], starterCodes: ["FED.2.01", "FED.4.01"] },
  { id: "HLT", code: "HLT", label: "HLT · Health Signs & Emergencies", pinterestUrl: "https://www.pinterest.com/YOUR_HANDLE/hlt-health-and-emergencies/", heroDir: "images/infographics/HLT/", heroes: [], starterCodes: ["HLT.2.01", "HLT.2.03", "HLT.4.01"] },
  { id: "BEH", code: "BEH", label: "BEH · Handling & Behaviour", pinterestUrl: "https://www.pinterest.com/YOUR_HANDLE/beh-handling-and-behaviour/", heroDir: "images/infographics/BEH/", heroes: [], starterCodes: ["BEH.2.01"] },
  { id: "HOM", code: "HOM", label: "HOM · Home & Life", pinterestUrl: "https://www.pinterest.com/YOUR_HANDLE/hom-home-and-life/", heroDir: "images/infographics/HOM/", heroes: [], starterCodes: ["HOM.1.01", "HOM.5.01"] },
  { id: "COM", code: "COM", label: "COM · Community, Law & Ethics", pinterestUrl: "https://www.pinterest.com/YOUR_HANDLE/com-community-law-ethics/", heroDir: "images/infographics/COM/", heroes: [], starterCodes: [] },
  { id: "SCI", code: "SCI", label: "SCI · Science Behind the Glass", pinterestUrl: "https://www.pinterest.com/YOUR_HANDLE/sci-science/", heroDir: "images/infographics/SCI/", heroes: [], starterCodes: [] },
  { id: "CUL", code: "CUL", label: "CUL · Culture & Curiosity", pinterestUrl: "https://www.pinterest.com/YOUR_HANDLE/cul-culture/", heroDir: "images/infographics/CUL/", heroes: [], starterCodes: ["CUL.4.01"] },
  { id: "SPP", code: "SPP", label: "SPP · Species Sets", pinterestUrl: "https://www.pinterest.com/YOUR_HANDLE/spp-species-sets/", heroDir: "images/infographics/SPP/", heroes: [], starterCodes: [] },
  { id: "PRN", code: "PRN", label: "PRN · Printables", pinterestUrl: "https://www.pinterest.com/YOUR_HANDLE/prn-printables/", heroDir: "images/infographics/PRN/", heroes: [], starterCodes: ["PRN.1.01-10", "PRN.5.04"] }
];

// Library code → where that topic lives on the site. Used by the gallery's "On this site" links.
//   go = view, focus = element id; optional: tab (Safety Lab tab), cheat (CHEATSHEETS id), qmode (quiz mode), species
const STARTER_LINKS = {
  "BUY.1.06": { title: "Zero-Bug Pet Picks", go: "quiz", focus: "petQuiz", qmode: "pet" },
  "BUY.1.14": { title: "Room & Air Check", go: "quiz", focus: "roomQuiz", qmode: "room" },
  "BUY.2.05": { title: "Snake Reality Check", go: "quiz", focus: "snakeCheck" },
  "BUY.3.01": { title: "Green-Light Breeder Checklist", go: "local", focus: "greenLight" },
  "BUY.5.05": { title: "Skip the Pet-Store Markup", go: "plan", focus: "budgetBox" },
  "WAT.2.01": { title: "Cloudy Water cheat sheet", go: "local", focus: "cheatBox", cheat: "cloudy" },
  "LND.1.11": { title: "What's Missing in My Setup?", go: "plan", focus: "gapBox" },
  "LND.2.02": { title: "Clean-Up Crew Matcher", go: "safety", focus: "cucBox", tab: "soil" },
  "LND.3.01": { title: "Mold & Fuzz cheat sheet", go: "local", focus: "cheatBox", cheat: "mold" },
  "LND.5.01": { title: "Vinegar Fizz & Rock ID", go: "safety", focus: "rockId", tab: "rocks" },
  "LND.5.09": { title: "Materials to Strictly Avoid", go: "safety", focus: "avoidSoil", tab: "soil" },
  "CLI.4.05": { title: "Winter Blackout Kit", go: "plan", focus: "blackoutBox" },
  "CLI.4.06": { title: "Breaker-Box Sheet", go: "local", focus: "breakerBox" },
  "FED.2.01": { title: "Feeder-Insect Care", go: "plan", focus: "feederBox", species: "leopard" },
  "FED.4.01": { title: "My Pet Won't Eat cheat sheet", go: "local", focus: "cheatBox", cheat: "noeat" },
  "HLT.2.01": { title: "Dead or Just Molting?", go: "community-lab", focus: "moltBox" },
  "HLT.2.03": { title: "Stuck Shed cheat sheet", go: "local", focus: "cheatBox", cheat: "shed" },
  "HLT.4.01": { title: "Emergency Numbers card", go: "local", focus: "emergencyCard" },
  "BEH.2.01": { title: "10-Day Snake Handling Ladder", go: "plan", focus: "snakeLadder", species: "cornsnake" },
  "HOM.1.01": { title: "Fridge Chart & Kid Jobs", go: "plan", focus: "fridgeChart" },
  "HOM.5.01": { title: "Bare-Minimum Mode", go: "plan", focus: "bareMin" },
  "CUL.4.01": { title: "Power Outage & Seasons", go: "plan", focus: "seasonList" },
  "PRN.1.01-10": { title: "10 Printable Forms", go: "local", focus: "formsBox" },
  "PRN.5.04": { title: "42 Enclosures Guide", go: "words", focus: "encGuide" }
};
const SOCIAL_LINKS = { pinterest: "", facebook: "", instagram: "" };   // fill in when your pages are live

// Enclosure cutout slots (Hobby Dictionary). Set ready: true once the image is in images/cutouts/
const ENCLOSURE_CUTOUTS = [
  { name: "Closed Moss Jar", file: "images/cutouts/closed-moss-jar.png", role: "Sealed mini forest", needs: "Bright indirect light · high humidity", skip: "Anyone who wants animals to watch", ready: false },
  { name: "Bottle Garden", file: "images/cutouts/bottle-garden.png", role: "Self-watering sealed garden", needs: "Indirect light · sealed", skip: "Impatient planters (slow growth)", ready: false },
  { name: "Open Succulent & Stone Bowl", file: "images/cutouts/stone-bowl.png", role: "Dry, sculptural desk garden", needs: "Bright light · dry air", skip: "Dark rooms", ready: false },
  { name: "Mineral Anchor Study", file: "images/cutouts/mineral-anchor.png", role: "Stone-only calm piece", needs: "No water, no light needs", skip: "No one—it's zero-care", ready: false },
  { name: "Paludarium", file: "images/cutouts/paludarium.png", role: "Land + water with a waterfall", needs: "Medium light · high humidity · pump", skip: "Zero-chore households", ready: false },
  { name: "Riparium Shoreline", file: "images/cutouts/riparium.png", role: "Plants rising out of water", needs: "Bright light · filter", skip: "Low-light rooms", ready: false },
  { name: "Arboreal Vivarium", file: "images/cutouts/arboreal-vivarium.png", role: "Tall rainforest for climbers", needs: "Strong light · daily misting", skip: "Anyone away often", ready: false },
  { name: "Formicarium + Outworld", file: "images/cutouts/formicarium.png", role: "Ant nest + foraging area", needs: "Stable room temp · escape barrier", skip: "Bug-averse homes", ready: false },
  { name: "Wardian Case", file: "images/cutouts/wardian-case.png", role: "Victorian glass plant case", needs: "Indirect light · humid", skip: "Tight budgets (antique styles cost more)", ready: false },
  { name: "Nano Aquarium", file: "images/cutouts/nano-aquarium.png", role: "Small planted tank for shrimp", needs: "Filter · heater · weekly water change", skip: "Anyone who won't test water", ready: false }
];
