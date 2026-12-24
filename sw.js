// Speichert das Spiel für unterwegs. VERSION bei jeder Änderung hochzählen (macht tools/bauen.py).
const VERSION = "e94a4a8e";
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
let laeuft = null; // Speichern im Hintergrund, immer nur einmal gleichzeitig
async function speichern(liste) {
  const c = await caches.open(BILDER);
  const gebraucht = new Set(liste.map((u) => new URL(u, registration.scope).href)), da = new Set();
  for (const alt of await c.keys()) if (gebraucht.has(alt.url)) da.add(alt.url); else await c.delete(alt); // nicht mehr verwendete Bilder
  const offen = [...gebraucht].filter((u) => !da.has(u));
  let netz = true;
  const spur = async () => {
    while (offen.length && netz) {
      try { await c.add(offen.shift()); } catch { netz = false; } // kein Netz: Die Seite fragt später noch einmal
    }
  };
  await Promise.all(Array.from({ length: 6 }, spur));
  return netz;
}
self.addEventListener("message", (e) => {
  if (!e.data?.speichern) return;
  laeuft ??= speichern(e.data.speichern).catch(() => false).finally(() => { laeuft = null; });
  e.waitUntil(laeuft.then((fertig) => e.source?.postMessage({ fertig })));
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
