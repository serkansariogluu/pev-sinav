/* Foreign Languages Exam — keeps a copy of the page so a reload works even without internet. Network first. */
var CACHE = 'pev-exam-v1';
self.addEventListener('install', function (e) { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(['./']); }).catch(function () {})); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) {
  var r = e.request; if (r.method !== 'GET' || new URL(r.url).origin !== location.origin || /\/panel\//.test(r.url)) return;
  e.respondWith(fetch(r).then(function (res) { var cp = res.clone(); caches.open(CACHE).then(function (c) { c.put(r, cp); }); return res; })
    .catch(function () { return caches.match(r).then(function (m) { return m || caches.match('./'); }); }));
});
