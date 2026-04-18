const CACHE_NAME = 'animal-game-v1';
const ASSETS = [
  '/',
  '/index.html',
  '/qual-e-a-capital.html',
  '/qual-e-o-meu-nome.html',
  '/jogo-da-memoria.html',
  '/jogo-da-memoria-pares.html',
  '/caca-palavras.html',
  '/relacionar-palavras.html',
  '/mais-atividades.html',
  '/clique-no-nome.html',
  '/style.css',
  '/script.js',
  '/manifest.json',
  '/acerto.mp3',
  '/sucesso.MP3',
  '/cachorro.png',
  '/elefante.png',
  '/gato.png',
  '/macaco.png',
  '/girafa.png',
  '/leao.png',
  '/cavalo.png',
  '/porco.png',
  '/jacare.png',
  '/192.png',
  '/512.png'
  '/login.html'
'/style-login.css'
'/login.js'
'/seguranca.js'
'/icone-login.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS))
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(response => response || fetch(event.request))
  );
});