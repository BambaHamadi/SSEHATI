// خدمة العمل: تخزين واجهة التطبيق ليعمل بسرعة وبدون اتصال جزئياً
const CACHE = "sshati-app-v1";
const CORE = ["./", "./index.html", "./manifest.webmanifest", "./assets/logo.webp",
  "./assets/icon-192.png", "./assets/icon-512.png", "./assets/maskable-512.png", "./assets/apple-touch-icon.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  // بيانات قاعدة البيانات دائماً من الشبكة
  if (url.hostname.endsWith("supabase.co")) return;

  // ملفات التطبيق: من الكاش أولاً ثم الشبكة
  if (url.origin === self.location.origin) {
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => {
      if (res.ok) caches.open(CACHE).then(c => c.put(req, res.clone()));
      return res;
    }).catch(() => caches.match("./index.html"))));
    return;
  }

  // الخطوط ومكتبة Supabase: عرض الكاش فوراً وتحديثه في الخلفية
  e.respondWith(caches.match(req).then(hit => {
    const net = fetch(req).then(res => {
      if (res.ok) caches.open(CACHE).then(c => c.put(req, res.clone()));
      return res;
    }).catch(() => hit);
    return hit || net;
  }));
});
