// Offline-cache. Eigen naam per app, zodat andere apps op dezelfde site (jmblom73.github.io) hun cache houden.
const P = "indonesisch-oefenen-";
const C = P + "fd09668b51";
const OUD = ["app-3e748541b0"]; // de vorige cache van deze app zelf
const FILES = ["./", "icon-192.png", "icon-512.png", "index.html", "manifest.webmanifest", "thumb.jpg", "video/beranda.jpg", "video/beranda.mp4", "video/beranda.webm", "video/kosakata.jpg", "video/kosakata.mp4", "video/kosakata.webm", "video/membaca.jpg", "video/membaca.mp4", "video/membaca.webm", "video/mendengar.jpg", "video/mendengar.mp4", "video/mendengar.webm", "video/menulis.jpg", "video/menulis.mp4", "video/menulis.webm", "video/percakapan.jpg", "video/percakapan.mp4", "video/percakapan.webm", "video/riwayat.jpg", "video/riwayat.mp4", "video/riwayat.webm", "video/tatabahasa.jpg", "video/tatabahasa.mp4", "video/tatabahasa.webm"];
self.addEventListener("install", e => e.waitUntil(caches.open(C).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C && (k.startsWith(P) || OUD.includes(k))).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(C).then(c => c.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request).catch(() => c.match("./")))));
});
