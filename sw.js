// Mini Pet Lab offline helper: saves the site on the phone after the first visit,
// so it still opens in pet-store "dead zones" with no signal.
// Bump VERSION whenever you upload new files so phones pick up the update.
const VERSION = "mpl-2026-12-20-v17";
const FILES = [
  "./", "index.html", "style.css", "dark.css", "data.js", "app.js", "site.webmanifest", "favicon.ico",
  "favicon-16x16.png", "favicon-32x32.png", "apple-touch-icon.png",
  "android-chrome-192x192.png", "android-chrome-512x512.png",
  "images/icon-avoid.png", "images/icon-sourcing.png", "images/icon-contracts.png", "images/icon-emergency.png", "images/icon-lighting.png", "images/icon-forager-jar.png", "images/qr-minipetlab.svg", "images/logo-mark.png", "images/logo-mark-dark.png", "images/logo-print.png", "images/card-choose.png", "images/icon-twotrips.png",
  "images/icon-safety.png", "images/icon-local.png", "images/icon-weight.png",
  "images/el-water.png", "images/el-plants.png", "images/el-soil.png", "images/el-air.png", "images/el-rocks.png",
  "images/icon-dictionary.png", "images/icon-passport-v3.svg", "images/icon-hygiene.png", "images/icon-driploop.png",
  "images/icon-vet.png", "images/icon-rehome.png", "images/icon-quarantine.png", "images/icon-bioactive.png",
  "images/icon-odd-tools.png", "images/icon-bookworm.svg", "images/icon-bio-health.png",
  "fonts/atkinson-hyperlegible-latin-400-normal.woff2", "fonts/atkinson-hyperlegible-latin-700-normal.woff2"
];
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
// Our own files: use the network when there is signal (fresh), fall back to the saved copy when there isn't.
self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== self.location.origin) return;
  // Gallery and picture-card images are never stored offline (keeps phones' storage small).
  if (/\/images\/(infographics|cutouts)\//.test(url.pathname)) return;
  e.respondWith(
    fetch(e.request).then((res) => {
      const copy = res.clone();
      caches.open(VERSION).then((c) => c.put(e.request, copy));
      return res;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }).then((r) => r || caches.match("index.html")))
  );
});
