// Offline-Cache: App-Dateien und MathJax werden beim ersten Start gespeichert.
const CACHE = "statphys-v2-1";
const SHELL = ["./", "./index.html", "./manifest.webmanifest", "./icons/icon-192.png", "./icons/icon-512.png"];
const MATHJAX = "https://cdnjs.cloudflare.com/ajax/libs/mathjax/3.2.2/es5/tex-svg.js";

self.addEventListener("install", e => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    await c.addAll(SHELL);
    try { await c.put(MATHJAX, await fetch(MATHJAX, { mode: "no-cors" })); } catch (err) {}
    self.skipWaiting();
  })());
});

self.addEventListener("activate", e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== CACHE) await caches.delete(k);
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    const hit = await c.match(req, { ignoreSearch: true });
    if (hit) {
      // im Hintergrund aktualisieren (eigene Dateien)
      if (new URL(req.url).origin === location.origin) fetch(req).then(r => r.ok && c.put(req, r)).catch(() => {});
      return hit;
    }
    try {
      const r = await fetch(req);
      if (r && (r.ok || r.type === "opaque")) c.put(req, r.clone());
      return r;
    } catch (err) {
      if (req.mode === "navigate") return (await c.match("./index.html")) || Response.error();
      return Response.error();
    }
  })());
});
