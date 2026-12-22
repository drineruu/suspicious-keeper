import { computed, ref } from 'vue'

// Chrome fires this once, early, so the listener lives at module level.
const installEvent = ref(null)
const installed = ref(
  window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true,
)

window.addEventListener('beforeinstallprompt', (event) => {
  event.preventDefault()
  installEvent.value = event
})

window.addEventListener('appinstalled', () => {
  installEvent.value = null
  installed.value = true
})

export function useInstall() {
  const canInstallNow = computed(() => installEvent.value !== null)

  async function installNow() {
    const event = installEvent.value
    if (!event) return
    // The browser only allows each prompt to be used once.
    installEvent.value = null
    await event.prompt()
  }

  return { installed, canInstallNow, installNow }
}
