// Service worker minimal: cachează shell-ul aplicației ca să funcționeze fără
// rețea după prima deschidere. Pozele de exerciții de pe jsDelivr se cachează
// oportunist ca stale-while-revalidate, ca să fie disponibile la sală.

const VERSIUNE = 'forta-v1';
const CDN_POZE = 'https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db';

self.addEventListener('install', (e) => {
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((chei) =>
        Promise.all(chei.filter((c) => c !== VERSIUNE).map((c) => caches.delete(c))),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (e) => {
  const cerere = e.request;
  if (cerere.method !== 'GET') return;

  const url = new URL(cerere.url);
  const esteBundle = url.origin === location.origin;
  const estePoza = cerere.url.startsWith(CDN_POZE);

  if (!esteBundle && !estePoza) return;

  e.respondWith(
    (async () => {
      const cache = await caches.open(VERSIUNE);
      const cachuit = await cache.match(cerere);

      const reteaua = fetch(cerere)
        .then((raspuns) => {
          if (raspuns && raspuns.ok) cache.put(cerere, raspuns.clone());
          return raspuns;
        })
        .catch(() => cachuit);

      return cachuit || reteaua;
    })(),
  );
});
