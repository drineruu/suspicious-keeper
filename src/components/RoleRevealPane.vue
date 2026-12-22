<script setup>
import { onMounted, ref } from 'vue'
import SecretHoldCard from './SecretHoldCard.vue'

const props = defineProps({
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

const headingRef = ref(null)

const playerName = props.playerName
const isImpostor = props.isImpostor
const secretWord = props.secretWord
const hintWord = props.hintWord
const showHint = props.showHint

onMounted(() => {
  headingRef.value?.focus({ preventScroll: true })
})
</script>

<template>
  <!-- The padding leaves room for the card's edges to swing out as it turns. -->
  <div class="py-8">
    <h1 ref="headingRef" tabindex="-1" class="sr-only">Pass the phone to {{ playerName }}</h1>
    <SecretHoldCard
      :player-name="playerName"
      :is-impostor="isImpostor"
      :secret-word="secretWord"
      :hint-word="hintWord"
      :show-hint="showHint"
      @seen="emit('seen')"
    />
  </div>
</template>
