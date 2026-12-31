// Keeps the lessons available without internet. Change the version after editing files.
var VERSION = 'esi-31';
var FILES = ['./', 'index.html', 'run.html', 'css/app.css', 'js/config.js', 'js/school.js', 'js/i18n.js',
  'js/lessons-7-8.js', 'js/lessons-9-10.js', 'js/lessons-11-12.js', 'js/lessons-code.js', 'js/materials.js', 'js/library.js', 'js/files.js', 'js/guide-text.js', 'js/guide.js', 'js/bank.js', 'js/islamic.js', 'js/islamic-gemini.js', 'js/islamic-channel.js', 'js/grade6.js', 'js/weekly.js', 'js/programme.js', 'js/auth.js', 'js/om.js', 'js/exam.js', 'js/app.js',
  'icons/logo.svg', 'icons/shelves.svg', 'control.json', 'icons/icon-192.png', 'manifest.webmanifest'];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(VERSION).then(function (c) { return c.addAll(FILES); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== VERSION; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
// Newest copy when online, saved copy when not.
self.addEventListener('fetch', function (e) {
  var url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin || url.pathname.indexOf('/download/') >= 0 || url.pathname.indexOf('/files/') >= 0) return;
  e.respondWith(fetch(e.request).then(function (r) {
    if (r.ok) { var copy = r.clone(); caches.open(VERSION).then(function (c) { c.put(e.request, copy); }); }
    return r;
  }).catch(function () { return caches.match(e.request, { ignoreSearch: true }); }));
});
