/* 거북이 시뮬레이터 서비스워커: 앱 파일과 모델을 캐시해 오프라인 실행 */
const CACHE = 'tortoise-sim-v2';
const FILES = [
  './', './index.html', './manifest.webmanifest',
  './lib/three.min.js', './lib/OrbitControls.js', './lib/GLTFLoader.js',
  './tortoise_model.b64.txt', './chassis_model.b64.txt',
  './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-512.png'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(hit => hit || fetch(e.request).then(res => {
    if (res.ok && new URL(e.request.url).origin === location.origin) { const cp = res.clone(); caches.open(CACHE).then(c => c.put(e.request, cp)); }
    return res;
  }).catch(() => caches.match('./index.html'))));
});
