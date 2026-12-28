// Lista de la compra PWA: carcasa en caché para funcionar sin conexión.
// Los datos NO pasan por aquí: viven en localStorage del iPhone.
const VERSION = "lista-compra-pwa-v26";
const ASSETS = [
  "./",
  "index.html",
  "manifest.webmanifest"
];

self.addEventListener("install", (event) => {
  // Activación inmediata: si una versión anterior quedó atascada en el
  // iPhone, esta la sustituye en cuanto se descarga, sin esperar a que
  // se cierren todas las ventanas. Cachear es best-effort: un fallo al
  // guardar un archivo no debe impedir que el service worker nuevo entre.
  event.waitUntil(
    caches.open(VERSION)
      .then((cache) => Promise.allSettled(ASSETS.map((a) => cache.add(a))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") self.skipWaiting();
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  if (req.mode === "navigate") {
    // Red primero para detectar versiones nuevas; sin conexión, la copia guardada.
    event.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(VERSION).then((cache) => cache.put("index.html", copy));
          return res;
        })
        .catch(() => caches.match("index.html").then((r) => r || caches.match("./")))
    );
    return;
  }

  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then((cached) => {
      const network = fetch(req).then((res) => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(VERSION).then((cache) => cache.put(req, copy));
        }
        return res;
      }).catch(() => cached);
      return cached || network;
    })
  );
});
