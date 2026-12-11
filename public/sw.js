// Minimal pass-through Service Worker for PWA installability across all Al-Afiyah units.
// Intentionally does NOT cache HTML/API responses so live updates always load fresh.
self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', () => {
  // Pass-through to network
});
