// Keeps a copy of the whole website on the iPad, so it opens without internet. VERSION and FILES come from the build.
// Pages come from the copy; when the website has changed, the new copy is fetched in the background and used from the next page on.
const VERSION = 'practice-pages-b27e4ab00fa0', FILES = ["./","icon-180.png","icon-192.png","icon-512.png","index.html","manifest.json","math-1.html","math-10.html","math-11.html","math-12.html","math-13.html","math-14.html","math-15.html","math-2.html","math-3.html","math-4.html","math-5.html","math-6.html","math-7.html","math-8.html","math-9.html","practice-1.html","practice-10.html","practice-11.html","practice-12.html","practice-13.html","practice-14.html","practice-15.html","practice-16.html","practice-17.html","practice-2.html","practice-3.html","practice-4.html","practice-5.html","practice-6.html","practice-7.html","practice-8.html","practice-9.html","reading-1.html","reading-10.html","reading-11.html","reading-12.html","reading-13.html","reading-14.html","reading-15.html","reading-2.html","reading-3.html","reading-4.html","reading-5.html","reading-6.html","reading-7.html","reading-8.html","reading-9.html"];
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
