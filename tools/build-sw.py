#!/usr/bin/env python3
"""Génère sw.js avec la liste de tous les fichiers à garder hors ligne."""
import hashlib, os, json
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
files = []
for d in ['', 'css', 'js', 'fonts', 'icons', 'data', 'data/es', 'data/en', 'data/dico']:
    p = os.path.join(ROOT, d)
    if not os.path.isdir(p):
        continue
    for f in sorted(os.listdir(p)):
        fp = os.path.join(p, f)
        if os.path.isfile(fp) and not f.startswith('.') and f not in ('sw.js', 'README.md') and not f.endswith('.py'):
            files.append((d + '/' + f).lstrip('/'))
h = hashlib.sha1()
for f in files:
    h.update(f.encode()); h.update(open(os.path.join(ROOT, f), 'rb').read())
version = h.hexdigest()[:10]
assets = ['./'] + files
sw = f"""// Généré par tools/build-sw.py : ne pas modifier à la main.
const VERSION = '{version}';
const CACHE = 'teachme-' + VERSION;
const ASSETS = {json.dumps(assets, ensure_ascii=False, indent=0)};

self.addEventListener('install', (e) => {{
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
}});

self.addEventListener('activate', (e) => {{
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => (k.startsWith('langues-') || k.startsWith('teachme-')) && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
}});

self.addEventListener('fetch', (e) => {{
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    caches.match(req, {{ ignoreSearch: true }}).then((hit) => {{
      if (hit) return hit;
      return fetch(req).then((res) => {{
        if (res.ok) {{
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy));
        }}
        return res;
      }}).catch(() => (req.mode === 'navigate' ? caches.match('./') : Response.error()));
    }})
  );
}});
"""
open(os.path.join(ROOT, 'sw.js'), 'w').write(sw)
print('sw.js', version, len(assets), 'fichiers')
