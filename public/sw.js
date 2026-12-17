// Minimal service worker: makes the app installable. Network-first, no offline caching of data/API
// (prescriptions & client data must always be live).
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", () => {});
