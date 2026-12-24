// Speichert das Spiel für unterwegs. VERSION bei jeder Änderung hochzählen (macht tools/bauen.py).
const VERSION = "1899fde0";
const HUELLE = `huelle-${VERSION}`, BILDER = "bilder-1";
const DATEIEN = ["./", "index.html", "app.css", "app.js", "spiel.js", "rassen.js", "fotos.js", "manifest.webmanifest",
  "fonts/bagel.woff2", "fonts/figtree.woff2", "art/hof.svg", "art/hof-weg.svg", "art/henne.svg", "art/beagle.svg",
  "art/collie.svg", "art/gras.svg", "art/gras-d.svg", "art/pfote.svg", "art/ei.svg", "icons/icon-180.png", "icons/icon-192.png", "icons/icon-512.png"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(HUELLE).then((c) => c.addAll(DATEIEN.map((d) => new Request(d, { cache: "reload" })))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => /^(huelle|bilder)-/.test(k) && k !== HUELLE && k !== BILDER).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("message", (e) => {
  if (!e.data?.speichern) return;
  e.waitUntil((async () => {
    const c = await caches.open(BILDER);
    const gebraucht = new Set(e.data.speichern.map((u) => new URL(u, registration.scope).href));
    for (const alt of await c.keys()) if (!gebraucht.has(alt.url)) await c.delete(alt); // nicht mehr verwendete Bilder
    for (const url of e.data.speichern) {
      if (await c.match(url)) continue;
      try { await c.add(url); } catch { return; } // kein Netz: beim nächsten Start geht es weiter
    }
  })());
});
self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return;
  if (["gezeichnet/", "version-1/"].some((o) => url.href.startsWith(registration.scope + o))) return; // eigene Fassungen mit eigenem Speicher
  const bild = /\/(fotos|sticker|lupe)\//.test(url.pathname);
  e.respondWith((async () => {
    const treffer = await caches.match(e.request, { ignoreSearch: true });
    if (treffer) return treffer;
    const antwort = await fetch(e.request);
    if (bild && antwort.ok) (await caches.open(BILDER)).put(e.request, antwort.clone());
    return antwort;
  })());
});
