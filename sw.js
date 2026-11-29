// Généré par tools/build-sw.py : ne pas modifier à la main.
const VERSION = '59c0f5b353';
const CACHE = 'teachme-' + VERSION;
const ASSETS = [
"./",
"index.html",
"manifest.webmanifest",
"css/app.css",
"js/app.js",
"js/conjugate.js",
"js/content.js",
"js/dico.js",
"js/main.js",
"js/pron-es.js",
"js/session.js",
"js/srs.js",
"js/store.js",
"js/ui.js",
"fonts/AtkinsonHyperlegible-400.woff2",
"fonts/AtkinsonHyperlegible-700.woff2",
"fonts/Caveat-500.woff2",
"fonts/Lexend-400.woff2",
"fonts/Lexend-600.woff2",
"fonts/Lexend-700.woff2",
"icons/apple-touch-icon.png",
"icons/icon-192.png",
"icons/icon-512-maskable.png",
"icons/icon-512.png",
"data/es/extra.js",
"data/es/grammar.js",
"data/es/grammar2.js",
"data/es/index.js",
"data/es/survival.js",
"data/es/themes1.js",
"data/es/themes2.js",
"data/es/themes3.js",
"data/es/themes4.js",
"data/es/verbs.js",
"data/en/extra.js",
"data/en/grammar.js",
"data/en/grammar2.js",
"data/en/index.js",
"data/en/survival.js",
"data/en/themes1.js",
"data/en/themes2.js",
"data/en/themes3.js",
"data/en/themes4.js",
"data/en/verbs.js",
"data/dico/d1.js",
"data/dico/d10.js",
"data/dico/d11.js",
"data/dico/d12.js",
"data/dico/d13.js",
"data/dico/d14.js",
"data/dico/d15.js",
"data/dico/d16.js",
"data/dico/d2.js",
"data/dico/d3.js",
"data/dico/d4.js",
"data/dico/d5.js",
"data/dico/d6.js",
"data/dico/d7.js",
"data/dico/d8.js",
"data/dico/d9.js",
"data/dico/index.js"
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => (k.startsWith('langues-') || k.startsWith('teachme-')) && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then((hit) => {
      if (hit) return hit;
      return fetch(req).then((res) => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy));
        }
        return res;
      }).catch(() => (req.mode === 'navigate' ? caches.match('./') : Response.error()));
    })
  );
});
