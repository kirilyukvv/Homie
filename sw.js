// Homie service worker: makes the app open without a connection after the first visit.
var CACHE = 'homie-v2';
var CORE = ['./', 'index.html', 'vendor/three.min.js', 'manifest.webmanifest', 'icons/icon-64.png',
            'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png'];
var FONT_HOSTS = ['fonts.googleapis.com', 'fonts.gstatic.com'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(CORE); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

function put(req, res) {
  if (res && (res.ok || res.type === 'opaque')) { var copy = res.clone(); caches.open(CACHE).then(function (c) { c.put(req, copy); }); }
  return res;
}
self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (FONT_HOSTS.indexOf(url.hostname) >= 0 || (url.origin === location.origin && url.pathname.indexOf('/vendor/') >= 0)) {
    // fonts and the bundled library never change: cache first
    e.respondWith(caches.match(req).then(function (hit) { return hit || fetch(req).then(function (res) { return put(req, res); }); }));
  } else if (url.origin === location.origin) {
    // the app itself: fresh from the network when online, the saved copy when not
    e.respondWith(fetch(req).then(function (res) { return put(req, res); }).catch(function () {
      return caches.match(req, { ignoreSearch: true }).then(function (hit) { return hit || caches.match('index.html'); });
    }));
  }
});
