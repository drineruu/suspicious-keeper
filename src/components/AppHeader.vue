<script setup>
defineProps({
  compact: {
    type: Boolean,
    default: false,
  },
})
</script>

<template>
  <header class="px-5 pt-[max(1.25rem,env(safe-area-inset-top))]">
    <div class="mx-auto max-w-md">
      <p
        class="font-display tracking-tight text-ink"
        :class="compact ? 'text-xl leading-none' : 'text-3xl leading-none'"
      >
        Suspicious Keeper
      </p>
    </div>
  </header>
</template>
