
const CACHE_NAME = "ssehati-approved-logo-v7";

const CORE_FILES = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icon-192.png",
  "./icon-512.png",
  "./ssehati-opening.jpg",
  "./ssehati-logo.jpg"
];

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);

    for (const file of CORE_FILES) {
      try {
        await cache.add(new Request(file, { cache: "reload" }));
      } catch (error) {
        console.warn("SSEHATI cache skipped:", file, error);
      }
    }

    await self.skipWaiting();
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const names = await caches.keys();

    await Promise.all(
      names
        .filter(name =>
          name.startsWith("ssehati-") && name !== CACHE_NAME
        )
        .map(name => caches.delete(name))
    );

    await self.clients.claim();
  })());
});

self.addEventListener("fetch", event => {
  const request = event.request;

  if (request.method !== "GET") return;

  const url = new URL(request.url);

  // لا نتدخل في طلبات Supabase أو النطاقات الخارجية.
  if (url.origin !== self.location.origin) return;

  // صفحات الموقع: الإنترنت أولاً لمنع عرض نسخة قديمة.
  if (
    request.mode === "navigate" ||
    request.destination === "document" ||
    url.pathname.endsWith(".html") ||
    url.pathname.endsWith("/")
  ) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);

      try {
        const response = await fetch(request, {
          cache: "no-store"
        });

        if (response && response.ok) {
          await cache.put(request, response.clone());

          if (
            url.pathname.endsWith("/") ||
            url.pathname.endsWith("/index.html")
          ) {
            await cache.put("./index.html", response.clone());
          }
        }

        return response;
      } catch (error) {
        const cached =
          await cache.match(request) ||
          await cache.match("./index.html") ||
          await cache.match("./");

        return cached || Response.error();
      }
    })());

    return;
  }

  // الملفات الثابتة.
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(request);

    if (cached) return cached;

    try {
      const response = await fetch(request);

      if (response && response.ok) {
        await cache.put(request, response.clone());
      }

      return response;
    } catch (error) {
      return Response.error();
    }
  })());
});
