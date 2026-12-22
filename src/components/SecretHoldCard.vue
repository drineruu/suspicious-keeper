<script setup>
import { onBeforeUnmount, ref } from 'vue'

defineProps({
  playerName: {
    type: String,
    required: true,
  },
  isImpostor: {
    type: Boolean,
    default: false,
  },
  secretWord: {
    type: String,
    default: '',
  },
  hintWord: {
    type: String,
    default: '',
  },
  showHint: {
    type: Boolean,
    default: true,
  },
})

const emit = defineEmits(['seen'])

/** How long the card must be held before it flips, in milliseconds. */
const HOLD_MS = 150
const FLIP_MS = 320
/** Keyboard only: there is no finger to lift, so the card closes itself after this long. */
const VIEW_MS = 2300

/** Shrinks text whose longest word would otherwise split across two lines. */
function fitText(text, normal, small, maxLetters) {
  const longest = Math.max(...text.split(/\s+/).map((word) => word.length))
  return longest > maxLetters ? small : normal
}

const isHolding = ref(false)
const isOpen = ref(false)
/** The fill stays up until the front has turned away, so it never drains in view. */
const isFilled = ref(false)
/** The role is only in the page while the back of the card can be seen. */
const hasRole = ref(false)

let pointerId = null
let holdTimer = 0
let fillTimer = 0
let viewTimer = 0
let clearTimer = 0

function startHold(event) {
  if (isOpen.value || pointerId !== null) return
  if (event.pointerType === 'mouse' && event.button !== 0) return

  pointerId = event.pointerId
  // On window, so the release is caught wherever the finger ends up.
  window.addEventListener('pointerup', endHold)
  window.addEventListener('pointercancel', endHold)
  window.addEventListener('blur', releaseHold)

  isHolding.value = true
  isFilled.value = true
  holdTimer = window.setTimeout(openCard, HOLD_MS)
}

function endHold(event) {
  if (event.pointerId === pointerId) releaseHold()
}

function stopListening() {
  pointerId = null
  window.removeEventListener('pointerup', endHold)
  window.removeEventListener('pointercancel', endHold)
  window.removeEventListener('blur', releaseHold)
}

function releaseHold() {
  stopListening()
  window.clearTimeout(holdTimer)
  isHolding.value = false
  isFilled.value = false
  if (isOpen.value) closeCard()
}

// Keyboards and assistive tech send a click with no pointer press, so they skip the hold.
function onClick(event) {
  if (event.detail !== 0 || isOpen.value || pointerId !== null) return
  openCard()
  viewTimer = window.setTimeout(closeCard, FLIP_MS + VIEW_MS)
}

function openCard() {
  window.clearTimeout(clearTimer)
  isHolding.value = false
  hasRole.value = true
  isOpen.value = true
  emit('seen')
  fillTimer = window.setTimeout(() => {
    isFilled.value = false
  }, FLIP_MS)
}

function closeCard() {
  window.clearTimeout(fillTimer)
  window.clearTimeout(viewTimer)
  isOpen.value = false
  clearTimer = window.setTimeout(() => {
    hasRole.value = false
  }, FLIP_MS)
}

onBeforeUnmount(() => {
  stopListening()
  for (const timer of [holdTimer, fillTimer, viewTimer, clearTimer]) window.clearTimeout(timer)
})
</script>

<template>
  <div
    class="scene mx-auto aspect-4/5 w-full max-w-[19rem] select-none"
    :style="{ '--hold': `${HOLD_MS}ms`, '--flip': `${FLIP_MS}ms` }"
    @contextmenu.prevent
  >
    <div class="flipper" :class="{ 'is-holding': isHolding, 'is-open': isOpen }">
      <div
        class="face back flex flex-col items-center justify-center rounded-xl border-2 border-ink bg-ink-soft px-6 text-center shadow-game"
        aria-live="polite"
      >
        <span class="dog-art text-white opacity-[0.06]" aria-hidden="true"></span>
        <template v-if="hasRole && isImpostor">
          <p class="eyebrow text-white">Your role</p>
          <p class="mt-3 font-archivo text-4xl tracking-wide text-impostor">Impostor</p>
          <template v-if="showHint && hintWord">
            <p class="mt-6 eyebrow text-gold">Hint</p>
            <p
              class="mt-2 max-w-full font-archivo tracking-wide text-balance break-words text-white"
              :class="fitText(hintWord, 'text-3xl', 'text-2xl', 11)"
            >
              {{ hintWord }}
            </p>
          </template>
        </template>
        <template v-else-if="hasRole">
          <p class="eyebrow text-white">You're a <span class="font-archivo tracking-wide text-crew">Keeper</span></p>
          <p class="mt-6 eyebrow text-gold">Secret word</p>
          <p
            class="mt-2 max-w-full font-archivo tracking-wide text-balance break-words text-white"
            :class="fitText(secretWord, 'text-3xl', 'text-2xl', 11)"
          >
            {{ secretWord }}
          </p>
        </template>
      </div>

      <button
        type="button"
        class="face front flex touch-none flex-col items-center rounded-xl border-2 border-ink bg-panel px-6 pt-8 pb-9 text-center shadow-game"
        :class="{ 'is-filled': isFilled }"
        :aria-label="`Press and hold to reveal ${playerName}'s role`"
        @pointerdown="startHold"
        @click="onClick"
        @touchstart.stop
      >
        <span class="dog-art text-pine opacity-[0.12]" aria-hidden="true"></span>
        <span class="relative flex w-full grow items-center justify-center">
          <span
            class="line-clamp-3 max-w-full font-archivo leading-tight tracking-wide break-words text-ink"
            :class="fitText(playerName, 'text-4xl', 'text-2xl', 9)"
          >
            {{ playerName }}
          </span>
        </span>
        <span
          class="hold-cue relative text-pine"
          :class="{ 'is-paused': isFilled || hasRole }"
          aria-hidden="true"
        >
          <!-- Pointer icon from Lucide Icons (ISC License): https://lucide.dev -->
          <svg
            viewBox="0 0 24 24"
            class="h-16 w-16"
            fill="none"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M22 14a8 8 0 0 1-8 8" />
            <path d="M18 11v-1a2 2 0 0 0-2-2 2 2 0 0 0-2 2" />
            <path d="M14 10V9a2 2 0 0 0-2-2 2 2 0 0 0-2 2v1" />
            <path d="M10 9.5V4a2 2 0 0 0-2-2 2 2 0 0 0-2 2v10" />
            <path
              d="M18 11a2 2 0 1 1 4 0v3a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"
            />
          </svg>
        </span>
        <span class="relative mt-4 font-archivo text-base tracking-wide text-ink">Hold to reveal</span>
      </button>
    </div>
  </div>
</template>

<style scoped>
.scene {
  perspective: 1200px;
  -webkit-touch-callout: none;
}

/* Turns on the card's own diagonal (it is 4 wide by 5 tall), so the bottom-right corner
   lifts over to the top-left. Every state uses the same axis, so the turn interpolates as
   an angle and the back lands upright. */
.flipper {
  position: relative;
  height: 100%;
  transform: scale(1) rotate3d(4, -5, 0, 0deg);
  transform-style: preserve-3d;
  transition: transform var(--flip) cubic-bezier(0.65, 0, 0.35, 1);
}

.flipper.is-holding {
  transform: scale(0.97) rotate3d(4, -5, 0, 0deg);
  transition: transform 120ms ease-out;
}

.flipper.is-open {
  transform: scale(1) rotate3d(4, -5, 0, 180deg);
}

.face {
  position: absolute;
  inset: 0;
  width: 100%;
  -webkit-backface-visibility: hidden;
  backface-visibility: hidden;
}

.back {
  transform: rotate3d(4, -5, 0, 180deg);
}

/* The fill is a background, not a moving element, and the hand only pulses while the card
   lies flat. Anything animating inside a face gets its own layer on phones, and that layer
   can trail behind the card as it turns. */
.front {
  background-image: linear-gradient(var(--color-gold), var(--color-gold));
  background-position: bottom;
  background-repeat: no-repeat;
  background-size: 100% 0%;
  transition: background-size 200ms ease-out;
}

/* Linear while held, because it shows time passing. Quick to drop on release. */
.front.is-filled {
  background-size: 100% 100%;
  transition: background-size var(--hold) linear;
}

/* The logo as one-color line art. The text color sets its color.
   The gradient fades out the lower body, where the logo's circle cuts it off. */
.dog-art {
  position: absolute;
  top: 5%;
  left: 0;
  width: 100%;
  aspect-ratio: 1;
  background: linear-gradient(currentColor 63%, transparent 95%);
  mask: url('../assets/dog-lines.png') center / contain no-repeat;
  pointer-events: none;
}

.hold-cue {
  animation: hold-cue 1.8s ease-in-out infinite;
}

.hold-cue.is-paused {
  animation: none;
}

@keyframes hold-cue {
  0%,
  100% {
    transform: scale(1);
  }
  50% {
    transform: scale(0.9);
  }
}

/* Crossfade instead of turning. */
@media (prefers-reduced-motion: reduce) {
  .flipper,
  .flipper.is-holding,
  .flipper.is-open,
  .back {
    transform: none;
  }

  .face {
    transition: opacity 200ms ease-out;
  }

  .back,
  .is-open .front {
    opacity: 0;
  }

  .is-open .back {
    opacity: 1;
  }

  .hold-cue {
    animation: none;
  }
}
</style>
