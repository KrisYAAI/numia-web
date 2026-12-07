const CACHE_NAME = 'numia-offline-v2';
const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './manifest.json',
  './css/styles.css',
  './assets/Vendor/tailwindcss.js',
  './assets/Fonts/DTM.ttf',
  './js/data/curriculum.js',
  './js/data/curriculumAdvanced.js',
  './js/services/storage.js',
  './js/engine/evaluator.js',
  './js/services/audio.js',
  './js/components/lab.js',
  './js/components/mascot.js',
  './js/components/challenge-hearts.js',
  './js/app.js',
  './assets/mascot/idle.png',
  './assets/mascot/happy.png',
  './assets/mascot/sad.png',
  './assets/mascot/alert.png',
  './assets/mascot/confused.png',
  './assets/mascot/sleep.png',
  './assets/mascot/gameover-0.png',
  './assets/mascot/gameover-1.png',
  './assets/mascot/gameover-3.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS_TO_CACHE))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});