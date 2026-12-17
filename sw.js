// Pica Boricua — service worker v16 (cache-first, caché versionada)
// COPIA DE PRUEBA (Fase 3): los activos binarios (iconos, logo, sonidos)
// se precargan desde https://picaboricua.com/ — archivos idénticos,
// servidos con Access-Control-Allow-Origin: * — porque el repo de
// prueba publica solo archivos de texto. La caché es la propia de
// este origen (pica-boricua-v19), separada de la de producción.
const CACHE_NAME = "pica-boricua-v19"; // v16: reconstrucción limpia (SPEC Fase 0) — salto de caché limpio desde v18
const PRECACHE_URLS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "https://picaboricua.com/icon-192.png",
  "https://picaboricua.com/icon-512.png",
  "https://picaboricua.com/apple-touch-icon.png",
  // v15: el logo y los sonidos salieron del HTML incrustado en base64
  // a archivos del repo; se precargan para que el juego offline los
  // tenga desde la primera instalación.
  "https://picaboricua.com/logo.webp",
  "https://picaboricua.com/sonidos/manigueta.wav",
  "https://picaboricua.com/sonidos/tac.wav",
  "https://picaboricua.com/sonidos/moneda.wav",
  "https://picaboricua.com/sonidos/toc.wav",
  "https://picaboricua.com/sonidos/victoria.wav",
  "https://picaboricua.com/sonidos/derrota.wav"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_URLS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key !== CACHE_NAME)
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  event.respondWith(
    caches.match(request, { ignoreSearch: true }).then((cached) => {
      if (cached) return cached;
      return fetch(request)
        .then((response) => {
          // Guarda copia de respuestas válidas del mismo origen para uso sin conexión.
          if (response && response.status === 200 && new URL(request.url).origin === self.location.origin) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => {
          // Sin conexión y sin caché de la petición: sirve la página principal.
          if (request.mode === "navigate") {
            return caches.match("./index.html");
          }
          return cached;
        });
    })
  );
});
