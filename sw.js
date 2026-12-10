/* VektraPlay - Service Worker
   - Precachea los archivos de la app para que abra sin internet.
   - index.html: primero red (así los cambios que subas a GitHub llegan de inmediato)
     y, si no hay conexión, usa la copia guardada.
   - Demás archivos (iconos, manifest): primero caché.
   Si cambias iconos o el manifest, sube el número de CACHE_VERSION. */
const CACHE_VERSION = "v2";
const CACHE = "vektraplay-" + CACHE_VERSION;
const ARCHIVOS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icon-192.png",
  "./icon-512.png",
  "./icon-maskable-512.png",
  "./apple-touch-icon.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE)
      // cache: "reload" evita que el caché HTTP de GitHub Pages entregue una versión vieja
      .then((cache) => cache.addAll(ARCHIVOS.map((u) => new Request(u, { cache: "reload" }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((claves) => Promise.all(claves.filter((k) => k.startsWith("vektraplay-") && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

function conTiempoLimite(promesa, ms) {
  return Promise.race([promesa, new Promise((_, rechazar) => setTimeout(() => rechazar(new Error("timeout")), ms))]);
}

async function primeroRed(req) {
  const cache = await caches.open(CACHE);
  try {
    // no-cache: siempre pregunta al servidor si hay versión nueva (el caché HTTP de GitHub Pages dura 10 min)
    const resp = await conTiempoLimite(fetch(req, { cache: "no-cache" }), 4000);
    if (resp && resp.ok) cache.put("./index.html", resp.clone());
    return resp;
  } catch (e) {
    return (await cache.match("./index.html")) || (await cache.match("./")) || Response.error();
  }
}

async function primeroCache(req) {
  const cache = await caches.open(CACHE);
  const guardado = await cache.match(req);
  if (guardado) return guardado;
  const resp = await fetch(req);
  if (resp && resp.ok) cache.put(req, resp.clone());
  return resp;
}

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET" || new URL(req.url).origin !== self.location.origin) return;
  event.respondWith(req.mode === "navigate" ? primeroRed(req) : primeroCache(req));
});
