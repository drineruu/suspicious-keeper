// Built into dist/sw.js by the serviceWorker plugin in vite.config.js, which
// replaces the two placeholders below.
const CACHE_PREFIX = 'suspicious-keeper-'
const APP_CACHE = `${CACHE_PREFIX}app-f971087aab83`
const FONT_CACHE = `${CACHE_PREFIX}fonts`
const APP_FILES = [
  "./",
  "assets/index-C2mggOQy.js",
  "assets/dog-lines-BnNdI5PD.png",
  "assets/index-ttd-988P.css",
  "assets/suspicious_dog-BuJTU3fT.png",
  "favicon.png",
  "manifest.webmanifest",
  "icons/icon-180.png",
  "icons/icon-192.png",
  "icons/icon-512.png"
]
const FONT_HOSTS = ['fonts.googleapis.com', 'fonts.gstatic.com']
const NETWORK_TIMEOUT_MS = 3000

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(APP_CACHE)
      .then((cache) => cache.addAll(APP_FILES.map((url) => new Request(url, { cache: 'reload' })))),
  )
})

// A new version waits until the page says it is safe to switch (see
// src/pwa/appUpdate.js), so a running game never loses its files mid-round.
// The very first install has nothing to replace, so it activates right away.
self.addEventListener('message', (event) => {
  if (event.data === 'SKIP_WAITING') self.skipWaiting()
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            // Other projects share this github.io origin, so only touch our own caches.
            .filter((key) => key.startsWith(CACHE_PREFIX) && key !== APP_CACHE && key !== FONT_CACHE)
            .map((key) => caches.delete(key)),
        ),
      )
      .then(() => self.clients.claim()),
  )
})

// Latest page when online; the saved one when offline or the connection stalls.
async function openPage(request) {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), NETWORK_TIMEOUT_MS)
  try {
    const response = await fetch(request, { signal: controller.signal })
    if (response.ok) return response
  } catch {
    // Fall through to the saved page.
  } finally {
    clearTimeout(timer)
  }
  const cache = await caches.open(APP_CACHE)
  return (await cache.match('./')) || fetch(request)
}

async function appFile(request) {
  const cache = await caches.open(APP_CACHE)
  return (await cache.match(request)) || fetch(request)
}

async function fontFile(request) {
  const cache = await caches.open(FONT_CACHE)
  const saved = await cache.match(request)
  if (saved) return saved
  const response = await fetch(request)
  if (response.ok || response.type === 'opaque') await cache.put(request, response.clone())
  return response
}

self.addEventListener('fetch', (event) => {
  const { request } = event
  if (request.method !== 'GET') return

  const url = new URL(request.url)
  if (request.mode === 'navigate') event.respondWith(openPage(request))
  else if (url.origin === self.location.origin) event.respondWith(appFile(request))
  else if (FONT_HOSTS.includes(url.hostname)) event.respondWith(fontFile(request))
})
