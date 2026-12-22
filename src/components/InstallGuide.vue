<script setup>
import { computed, ref } from 'vue'
import { useGame } from '../composables/useGame.js'
import { useInstall } from '../composables/useInstall.js'
import InstallStepArt from './InstallStepArt.vue'
import PrimaryButton from './PrimaryButton.vue'

const { goHome } = useGame()
const { installed, canInstallNow, installNow } = useInstall()

const guides = {
  iphone: {
    label: 'iPhone',
    steps: [
      {
        art: 'ios-menu',
        title: 'Open this page in Safari, then tap •••',
        note: 'It is beside the address bar. On older iPhones, tap the Share button at the bottom and skip to step 3.',
      },
      { art: 'ios-share', title: 'Tap Share' },
      {
        art: 'ios-add',
        title: 'Tap Add to Home Screen',
        note: 'Can’t see it? Scroll down the list, or tap View More.',
      },
      {
        art: 'ios-confirm',
        title: 'Tap Add',
        note: 'If you see Open as Web App, keep it on.',
      },
      { art: 'done', title: 'Open the game from your Home Screen' },
    ],
  },
  android: {
    label: 'Android',
    steps: [
      {
        art: 'android-menu',
        title: 'Open this page in Chrome, then tap ⋮',
        note: 'It is in the top corner, beside the address bar.',
      },
      {
        art: 'android-add',
        title: 'Tap Add to Home screen',
        note: 'On some phones it says Install app.',
      },
      {
        art: 'android-confirm',
        title: 'Tap Install',
        note: 'If you are asked to choose, pick Install, not Create shortcut.',
      },
      { art: 'done', title: 'Open the game from your Home Screen' },
    ],
  },
}

// Only picks which guide shows first. Both are always one tap away.
const platform = ref(/android/i.test(navigator.userAgent) ? 'android' : 'iphone')
const steps = computed(() => guides[platform.value].steps)
</script>

<template>
  <section class="mx-auto flex w-full max-w-md flex-col px-5 py-6">
    <h1 class="font-display text-3xl tracking-tight">Add to Home Screen</h1>

    <template v-if="installed">
      <p class="mt-4 text-lg leading-relaxed text-muted">
        All set. Suspicious Keeper is on your device, so you can open it like any other app.
      </p>
    </template>

    <template v-else>
      <p class="mt-3 text-base leading-relaxed text-muted">
        Open the game like an app: full screen, one tap away, and playable offline.
      </p>

      <div v-if="canInstallNow" class="mt-6">
        <PrimaryButton @click="installNow">Install now</PrimaryButton>
        <p class="mt-4 text-sm text-muted">Or follow these steps:</p>
      </div>

      <div class="mt-6 flex gap-2" role="group" aria-label="Choose your phone">
        <button
          v-for="(guide, key) in guides"
          :key="key"
          type="button"
          :aria-pressed="platform === key"
          class="min-h-12 flex-1 touch-manipulation rounded-xl border-2 border-ink px-3 font-archivo text-sm text-ink select-none"
          :class="platform === key ? 'bg-gold' : 'bg-panel hover:bg-mist'"
          @click="platform = key"
        >
          {{ guide.label }}
        </button>
      </div>

      <ol class="mt-6 space-y-4">
        <li
          v-for="(step, index) in steps"
          :key="step.art"
          class="overflow-hidden rounded-xl border-2 border-ink bg-panel shadow-game"
        >
          <InstallStepArt :name="step.art" class="border-b-2 border-ink" />
          <div class="flex gap-3 p-4">
            <span
              class="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-gold text-sm font-black text-ink"
            >
              {{ index + 1 }}
            </span>
            <div class="min-w-0 pt-1">
              <h2 class="text-base leading-snug font-bold text-ink">{{ step.title }}</h2>
              <p v-if="step.note" class="mt-1 text-sm leading-relaxed text-muted">{{ step.note }}</p>
            </div>
          </div>
        </li>
      </ol>
    </template>

    <div class="mt-8">
      <PrimaryButton variant="secondary" @click="goHome">Back</PrimaryButton>
    </div>
  </section>
</template>
