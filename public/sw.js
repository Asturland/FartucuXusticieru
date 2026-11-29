// Sin conexión: sirve lo guardado y actualiza en segundo plano (la versión nueva se ve en la siguiente apertura).
const CACHE = 'fartucando-v1'
self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', (e) => e.waitUntil(
  caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()),
))
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url)
  if (e.request.method !== 'GET' || url.origin !== location.origin) return
  e.respondWith(caches.open(CACHE).then(async (cache) => {
    const guardada = await cache.match(e.request)
    const red = fetch(e.request).then((r) => { if (r.ok) cache.put(e.request, r.clone()); return r }).catch(() => guardada)
    return guardada ?? red
  }))
})
