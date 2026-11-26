// Mémoire hors ligne de Selah Infinity Challenge.
// - La page (index.html) : réseau d'abord, pour toujours avoir la dernière version ;
//   la copie gardée sert seulement quand il n'y a pas de connexion.
// - Les bibliothèques (React, Babel) et les polices : copie gardée d'abord
//   (leurs adresses contiennent un numéro de version, elles ne changent jamais).
// Les données de suivi ne sont pas ici : elles restent dans le stockage du navigateur.
var CACHE = 'pages-selah-infinity-v1';
var PAGE = [
  './',
  'index.html',
  'manifest.webmanifest',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/maskable-512.png',
  'icons/apple-touch-icon.png'
];
var LIBS = [
  'https://cdnjs.cloudflare.com/ajax/libs/react/18.2.0/umd/react.production.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/react-dom/18.2.0/umd/react-dom.production.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/babel-standalone/7.24.7/babel.min.js'
];

self.addEventListener('install', function (event) {
  event.waitUntil(caches.open(CACHE).then(function (cache) {
    return cache.addAll(PAGE).then(function () {
      // Les bibliothèques sont gardées au mieux : une erreur réseau ici ne bloque pas l'installation.
      return Promise.all(LIBS.map(function (u) { return cache.add(u).catch(function () {}); }));
    });
  }));
  self.skipWaiting();
});

self.addEventListener('activate', function (event) {
  event.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k.indexOf('pages-selah-infinity-') === 0 && k !== CACHE; })
      .map(function (k) { return caches.delete(k); }));
  }));
  self.clients.claim();
});

self.addEventListener('fetch', function (event) {
  var req = event.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);

  // La page elle-même : réseau d'abord.
  if (req.mode === 'navigate') {
    event.respondWith(fetch(req).then(function (res) {
      var copie = res.clone();
      caches.open(CACHE).then(function (c) { c.put('index.html', copie); });
      return res;
    }).catch(function () {
      return caches.match('index.html');
    }));
    return;
  }

  // Bibliothèques, polices, icônes : copie gardée d'abord, sinon réseau (et on garde la réponse).
  var garder = url.origin === location.origin ||
    url.hostname === 'cdnjs.cloudflare.com' ||
    url.hostname === 'fonts.googleapis.com' ||
    url.hostname === 'fonts.gstatic.com';
  if (!garder) return;
  event.respondWith(caches.match(req).then(function (trouve) {
    return trouve || fetch(req).then(function (res) {
      if (res && (res.ok || res.type === 'opaque')) {
        var copie = res.clone();
        caches.open(CACHE).then(function (c) { c.put(req, copie); });
      }
      return res;
    });
  }));
});
