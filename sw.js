// Fichier généré par tools/build.js : fonctionnement hors ligne
const CACHE = 'chouette-3abe122ef4';
const FILES = ["./","index.html","style.css","manifest.webmanifest","icon-192.png","icon-512.png","core.js","art.js","sounds.js","data/allemand.js","data/anglais.js","data/arts.js","data/emc.js","data/espagnol.js","data/francais.js","data/geo.js","data/histoire.js","data/latin.js","data/maths.js","data/physique.js","data/ses.js","data/snt.js","data/svt.js","data/techno.js","engine.js"];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('chouette-') && n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => { if (e.request.method === 'GET' && e.request.url.startsWith(self.location.origin)) e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request))); });
