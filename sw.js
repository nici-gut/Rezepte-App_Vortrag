self.addEventListener('install', (event) => {
    console.log('Service Worker: Installiert');
    self.skipWaiting();
});

self.addEventListener('activate', (event) => {
    console.log('Service Worker: Aktiviert');
});

self.addEventListener('fetch', (event) => {
    event.respondWith(fetch(event.request));
});