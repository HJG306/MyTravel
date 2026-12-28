// MyTravel V1.0.0 · Only cache this deployment's own files.
const ver = '1.0.0',
  base = self.registration.scope,
  prefix = 'mt:' + base + ':',
  cache = prefix + ver;
const paths = [
  '',
  'index.html',
  'app.js?v=' + ver,
  'style.css?v=' + ver,
  'places.webp',
  'leaflet.css?v=' + ver,
  'leaflet.js?v=' + ver,
  'sheet.js?v=' + ver,
].map((x) => new URL(x, base).href);
self.addEventListener('install', (e) =>
  e.waitUntil(
    caches
      .open(cache)
      .then((c) => c.addAll(paths))
      .then(() => self.skipWaiting()),
  ),
);
self.addEventListener('activate', (e) =>
  e.waitUntil(
    caches
      .keys()
      .then((ks) =>
        Promise.all(ks.filter((k) => k.startsWith(prefix) && k !== cache).map((k) => caches.delete(k))),
      )
      .then(() => self.clients.claim()),
  ),
);
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || !u.href.startsWith(base)) return;
  const doc = e.request.mode === 'navigate' && [base, base + 'index.html'].includes(u.origin + u.pathname);
  if (doc)
    e.respondWith(
      fetch(e.request)
        .then((r) => {
          if (!r.ok) throw Error();
          return r;
        })
        .catch(() => caches.open(cache).then((c) => c.match(paths[1]))),
    );
  else if (paths.includes(u.href))
    e.respondWith(caches.open(cache).then(async (c) => (await c.match(u.href)) || fetch(e.request)));
});
