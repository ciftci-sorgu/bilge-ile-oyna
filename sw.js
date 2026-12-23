// Yeni sürüm yüklerken yalnızca SURUM numarasını artırın; tabletler kendiliğinden güncellenir.
const SURUM = 'bilge-8';
const DOSYALAR = ['./', './index.html', './cizimler.js', './oyunlar.js', './ingilizce.js', './cizgi.js', './dis.js', './macera.js', './manifest.webmanifest', './icon-180.png', './icon-192.png', './icon-512.png'];
// ?v= eklenir ki aradaki önbellekler eski dosyayı vermesin. Tek dosya bile inmezse kurulum iptal olur, eski sürüm çalışmaya devam eder.
self.addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(SURUM);
  const y = await Promise.all(DOSYALAR.map(async u => { const r = await fetch(u + '?v=' + SURUM, { cache: 'reload' }); if (!r.ok) throw new Error(u); return [u, r]; }));
  await Promise.all(y.map(([u, r]) => c.put(u, r)));
  await self.skipWaiting();
})()));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('bilge-') && x !== SURUM).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.open(SURUM).then(c => c.match(e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
