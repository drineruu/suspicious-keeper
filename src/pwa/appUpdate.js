// Keeps an installed (home screen) copy of the app up to date.
//
// Home screen apps are rarely closed: the phone resumes them from memory, so
// the old code keeps running even after a deploy. This checks for a new
// service worker whenever the app comes back to the foreground (and every so
// often while it stays open), then reloads into the new version when that
// cannot interrupt a game.
//
// Cost while playing: one tiny sw.js request on resume and every 30 minutes.

const CHECK_EVERY_MS = 30 * 60 * 1000
const MIN_GAP_MS = 60 * 1000

export function startAppUpdates({ isSafeToReload }) {
  if (!import.meta.env.PROD || !('serviceWorker' in navigator)) {
    return { applyIfReady() {}, stop() {} }
  }

  let registration = null
  let lastCheck = 0
  let applying = false
  let stopped = false

  // Only reload for a switch we asked for, not for the first install claiming the page.
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (applying) window.location.reload()
  })

  function applyIfReady() {
    const waiting = registration?.waiting
    if (!waiting || applying || !navigator.serviceWorker.controller) return
    if (!isSafeToReload()) return
    applying = true
    waiting.postMessage('SKIP_WAITING')
  }

  function watchInstalling(worker) {
    worker?.addEventListener('statechange', () => {
      if (worker.state === 'installed') applyIfReady()
    })
  }

  function check() {
    if (!registration || document.hidden) return
    const now = Date.now()
    if (now - lastCheck < MIN_GAP_MS) return
    lastCheck = now
    registration.update().catch(() => {
      // Offline or the server is unreachable: try again next time.
    })
  }

  function onVisibilityChange() {
    if (document.hidden) applyIfReady()
    else check()
  }

  async function register() {
    try {
      registration = await navigator.serviceWorker.register(`${import.meta.env.BASE_URL}sw.js`)
    } catch (error) {
      console.warn('Offline support is unavailable.', error)
      return
    }
    if (stopped) return
    registration.addEventListener('updatefound', () => watchInstalling(registration.installing))
    watchInstalling(registration.installing)
    applyIfReady()
  }

  if (document.readyState === 'complete') register()
  else window.addEventListener('load', register, { once: true })

  document.addEventListener('visibilitychange', onVisibilityChange)
  const timer = setInterval(check, CHECK_EVERY_MS)

  return {
    // Call when the app reaches a calm moment, such as returning home.
    applyIfReady,
    stop() {
      stopped = true
      document.removeEventListener('visibilitychange', onVisibilityChange)
      clearInterval(timer)
    },
  }
}
