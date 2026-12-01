// Minimal service worker: makes the app installable. It caches nothing,
// so you always get the latest page and your data always comes fresh from GitHub.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", () => {});
