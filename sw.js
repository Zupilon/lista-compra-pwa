// Lista de la compra PWA: carcasa en caché para funcionar sin conexión.
// Los datos NO pasan por aquí: viven en localStorage del iPhone.
const VERSION = "lista-compra-pwa-v105";
const ASSETS = [
  "./",
  "index.html",
  "eliminar-cuenta.html",
  "manifest.webmanifest",
  "img/recetas/tortilla.jpg",
  "img/recetas/pasta.jpg",
  "img/recetas/arroz.jpg",
  "img/recetas/ensalada.jpg",
  "img/recetas/sopa.jpg",
  "img/recetas/salteado.jpg",
  "img/recetas/horno.jpg",
  "img/recetas/pescado.jpg",
  "img/recetas/legumbre.jpg",
  "img/recetas/tostada.jpg",
  "img/apple-touch-icon.png",
  "img/favicon.png",
  "img/icono-1.png",
  "img/icono-2.png",
  "img/icono-3.png",
  "img/icono-4.png"
];

self.addEventListener("install", (event) => {
  // Cachear es best-effort. Activar en cuanto se descarga: la página ya se
  // sirve «red primero», así que dejar el worker en espera solo hacía que el
  // aviso de «versión nueva» saliera en cada apertura aunque la página ya
  // fuera la nueva. La página no se recarga sola al cambiar el worker.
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
  if (!event.data) return;
  if (event.data.type === "SKIP_WAITING") self.skipWaiting();
  if (event.data.type === "GET_VERSION" && event.ports && event.ports[0]) {
    event.ports[0].postMessage({ version: VERSION });
  }
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  // La comprobación de versión nueva va siempre al servidor, nunca a la caché.
  if (url.pathname.endsWith("/sw.js")) return;

  if (req.mode === "navigate") {
    // Red primero para detectar versiones nuevas; sin conexión, la copia guardada.
    // Solo la raíz/index se guarda como «index.html»: otra página
    // (eliminar-cuenta.html) se guarda con su propia dirección, para no
    // pisar la app ni servir la app en su lugar sin conexión.
    const isIndex = url.pathname.endsWith("/") || url.pathname.endsWith("/index.html");
    event.respondWith(
      // «no-cache»: preguntar al servidor; si no, el iPhone reutiliza la página 10 minutos.
      fetch(req.url, { cache: "no-cache", credentials: "same-origin" })
        .then((res) => {
          const copy = res.clone();
          caches.open(VERSION).then((cache) => cache.put(isIndex ? "index.html" : req, copy));
          return res;
        })
        .catch(() => caches.match(req, { ignoreSearch: true })
          .then((r) => r || (isIndex
            ? caches.match("index.html").then((x) => x || caches.match("./"))
            : caches.match("index.html"))))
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
