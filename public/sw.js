// Cairn service worker: caches core studio shell and hero artwork for offline use. Never caches /api/ or /health.
const CACHE = "cairn-v22";
const CORE_ASSETS = [
  "./index.html",
  "./privacy.html",
  "./terms.html",
  "./styles.css?v=22",
  "./app.js?v=22",
  "./manifest.webmanifest",
  "./cairn-mark.svg",
  "./favicon-32.png",
  "./icon-192.png",
  "./icon-512.png",
  "./icon-maskable-512.png",
  "./apple-touch-icon.png",
  "./assets/react-bits-islands.css?v=22",
  "./assets/react-bits-islands.js?v=22"
];
const ARTWORK_ASSETS = [
  "./assets/sunlit-hero.jpg",
  "./assets/sunlit-fp2-hero.jpg",
  "./assets/sunlit-second-order-hero.jpg",
  "./assets/sunlit-so2-hero.jpg",
  "./assets/sunlit-systems-hero.jpg",
  "./assets/sunlit-sys2-hero.jpg",
  "./assets/sunlit-gt-hero.jpg",
  "./assets/sunlit-gt2-hero.jpg",
  "./assets/sunlit-apply.jpg"
];
const ASSETS = [...CORE_ASSETS, ...ARTWORK_ASSETS];
const ALLOWED_HTML_ROUTES = new Set(["/", "/index.html", "/privacy.html", "/terms.html"]);
const MAX_RUNTIME_CACHE_ENTRIES = 60;

function htmlCacheKey(pathname) {
  return pathname === "/" ? "./index.html" : "." + pathname;
}

function isCacheableResponse(res) {
  if (!res || !res.ok || res.type !== "basic") return false;
  const cc = (res.headers.get("cache-control") || "").toLowerCase();
  if (cc.includes("no-store") || cc.includes("private")) return false;
  return true;
}

async function trimCache(cache) {
  const keys = await cache.keys();
  let remaining = keys.length;
  if (remaining <= MAX_RUNTIME_CACHE_ENTRIES) return;
  const pinned = new Set(ASSETS.map((a) => new URL(a, self.location.href).href));
  for (const key of keys) {
    if (remaining <= MAX_RUNTIME_CACHE_ENTRIES) break;
    if (!pinned.has(key.url)) {
      await cache.delete(key);
      remaining -= 1;
    }
  }
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then(async (cache) => {
        await Promise.all(
          CORE_ASSETS.map((asset) => cache.add(new Request(asset, { cache: "reload" })))
        );
        await Promise.allSettled(
          ARTWORK_ASSETS.map((asset) => cache.add(new Request(asset, { cache: "reload" })))
        );
      })
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key)))
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  const url = new URL(req.url);
  if (
    req.method !== "GET" ||
    url.origin !== location.origin ||
    url.pathname.startsWith("/api/") ||
    url.pathname === "/health" ||
    url.pathname.startsWith("/.well-known/")
  ) {
    return;
  }

  const isHtmlRequest =
    req.mode === "navigate" || url.pathname === "/" || url.pathname.endsWith(".html");

  if (isHtmlRequest) {
    const key = htmlCacheKey(url.pathname);
    const shouldCacheHtml = ALLOWED_HTML_ROUTES.has(url.pathname);
    // Network-first for HTML navigations with path-isolated offline cache fallback (never poisons ./index.html).
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (shouldCacheHtml && isCacheableResponse(res)) {
            const copy = res.clone();
            event.waitUntil(caches.open(CACHE).then((cache) => cache.put(key, copy)));
          }
          return res;
        })
        .catch(() =>
          caches
            .match(key)
            .then((hit) => hit || caches.match(req))
            .then((hit) => hit || (url.pathname === "/" || url.pathname === "/index.html" ? caches.match("./index.html") : null))
            .then((hit) => hit || new Response("Offline", { status: 503, statusText: "Offline" }))
        )
    );
    return;
  }

  // Stale-while-revalidate for static assets and hero artwork with safe 503 offline fallback.
  // Normalize cache key for unversioned static assets while preserving ?v= for versioned assets.
  const cacheKeyReq = url.searchParams.has("v") ? req : new Request(url.origin + url.pathname);
  event.respondWith(
    caches.match(cacheKeyReq).then((cached) => {
      const networkFetch = fetch(req)
        .then((res) => {
          if (isCacheableResponse(res)) {
            const copy = res.clone();
            event.waitUntil(
              caches.open(CACHE).then(async (cache) => {
                await cache.put(cacheKeyReq, copy);
                await trimCache(cache);
              })
            );
          }
          return res;
        })
        .catch(() => cached || new Response("", { status: 503, statusText: "Offline" }));

      if (cached) {
        event.waitUntil(networkFetch);
        return cached;
      }
      return networkFetch;
    })
  );
});
