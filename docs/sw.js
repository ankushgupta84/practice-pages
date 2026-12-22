// Keeps a copy of the whole website on the iPad, so it opens without internet. VERSION and FILES come from the build.
// Pages come from the copy; when the website has changed, the new copy is fetched in the background and used from the next page on.
const VERSION = 'practice-pages-29b4a696306e', FILES = ["./","icon-180.png","icon-192.png","icon-512.png","index.html","manifest.json","math-1.html","math-2.html","math-3.html","math-4.html","math-5.html","practice-1.html","practice-2.html","practice-3.html","practice-4.html","practice-5.html","practice-6.html","practice-7.html","reading-1.html","reading-2.html","reading-3.html","reading-4.html","reading-5.html"];
self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))));
});
self.addEventListener('activate', e => e.waitUntil(caches.keys()
  .then(keys => Promise.all(keys.filter(k => k.startsWith('practice-pages-') && k !== VERSION).map(k => caches.delete(k))))
  .then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.open(VERSION).then(c => c.match(e.request, { ignoreSearch: true })).then(hit => hit || fetch(e.request)));
});
