/* Budget Tracker Service Worker */
const CACHE = "budget-v2";

/* Cache all core assets on install */
self.addEventListener("install", e => {
  e.waitUntil(
    caches.open(CACHE).then(cache =>
      cache.addAll([
        "./",
        "./index.html",
        "./manifest.json",
        "./icons/icon-192.png",
        "./icons/icon-512.png",
      ])
    ).then(() => self.skipWaiting())
  );
});

/* Remove old caches on activate */
self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

/* Network-first for same-origin, cache-first for everything else */
self.addEventListener("fetch", e => {
  /* Skip non-GET and cross-origin requests like CDN/API */
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return;

  e.respondWith(
    caches.open(CACHE).then(async cache => {
      /* Try network first */
      try {
        const fresh = await fetch(e.request);
        if (fresh.ok) cache.put(e.request, fresh.clone());
        return fresh;
      } catch {
        /* Offline — serve from cache */
        const cached = await cache.match(e.request);
        return cached || cache.match("./index.html");
      }
    })
  );
});
