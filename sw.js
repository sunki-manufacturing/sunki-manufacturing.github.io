// Service worker minimal agar Sunki bisa dipasang sebagai aplikasi.
// Tidak menyimpan data apa pun: semua permintaan diteruskan langsung ke jaringan.
self.addEventListener("install", function () { self.skipWaiting(); });
self.addEventListener("activate", function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener("fetch", function (e) { e.respondWith(fetch(e.request)); });
