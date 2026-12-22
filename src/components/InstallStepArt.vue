<script setup>
// Simplified drawings of the phone screens in the install guide.
// Gold marks the thing to tap. The step text says the same, so these are decorative.
defineProps({
  name: {
    type: String,
    required: true,
  },
})

const icon = `${import.meta.env.BASE_URL}icons/icon-192.png`
</script>

<template>
  <svg viewBox="0 0 320 180" class="install-art block w-full bg-panel-edge" aria-hidden="true">
    <defs>
      <clipPath id="install-art-icon"><rect width="48" height="48" rx="11" /></clipPath>
    </defs>

    <!-- iPhone: bottom of the screen -->
    <template v-if="name === 'ios-menu' || name === 'ios-share'">
      <rect class="phone" x="45" y="-40" width="230" height="204" rx="30" />
      <rect class="line" x="69" y="18" width="120" height="10" rx="5" />
      <rect class="line" x="69" y="38" width="182" height="10" rx="5" />
      <rect class="line" x="69" y="58" width="150" height="10" rx="5" />
      <circle class="control" cx="76" cy="132" r="16" />
      <path class="stroke" d="M79 125l-7 7 7 7" />
      <rect class="control" x="98" y="116" width="122" height="32" rx="16" />
      <text x="159" y="136" text-anchor="middle" font-size="11">drineruu.github.io</text>
      <circle v-if="name === 'ios-menu'" class="halo" cx="243" cy="132" r="25" />
      <circle :class="name === 'ios-menu' ? 'target' : 'control'" cx="243" cy="132" r="16" />
      <g class="fill">
        <circle cx="236" cy="132" r="2.2" />
        <circle cx="243" cy="132" r="2.2" />
        <circle cx="250" cy="132" r="2.2" />
      </g>
    </template>

    <template v-if="name === 'ios-share'">
      <rect class="sheet" x="111" y="12" width="150" height="98" rx="16" />
      <rect class="target" x="118" y="19" width="136" height="34" rx="10" />
      <path class="stroke" d="M131 33h-3v13h14V33h-3M135 40V26m-4 4l4-4 4 4" />
      <text x="154" y="41" font-size="14" font-weight="700">Share</text>
      <circle class="line" cx="135" cy="69" r="6" />
      <rect class="line" x="154" y="64" width="78" height="10" rx="5" />
      <circle class="line" cx="135" cy="92" r="6" />
      <rect class="line" x="154" y="87" width="58" height="10" rx="5" />
    </template>

    <!-- iPhone: share sheet -->
    <template v-else-if="name === 'ios-add'">
      <rect class="phone" x="45" y="-40" width="230" height="260" rx="30" />
      <rect class="sheet" x="47" y="14" width="226" height="200" rx="20" />
      <rect class="line" x="142" y="22" width="36" height="5" rx="2.5" />
      <rect class="line" x="67" y="44" width="104" height="10" rx="5" />
      <circle class="line" cx="246" cy="49" r="7" />
      <rect class="line" x="67" y="72" width="78" height="10" rx="5" />
      <circle class="line" cx="246" cy="77" r="7" />
      <rect class="target" x="57" y="96" width="206" height="38" rx="10" />
      <text x="69" y="120" font-size="14" font-weight="700">Add to Home Screen</text>
      <rect class="stroke" x="238" y="107" width="16" height="16" rx="4" />
      <path class="stroke" d="M246 111v8m-4-4h8" />
      <rect class="line" x="67" y="150" width="92" height="10" rx="5" />
      <circle class="line" cx="246" cy="155" r="7" />
    </template>

    <!-- iPhone: confirm -->
    <template v-else-if="name === 'ios-confirm'">
      <rect class="phone" x="45" y="-40" width="230" height="260" rx="30" />
      <rect class="sheet" x="47" y="14" width="226" height="200" rx="20" />
      <text x="61" y="44" font-size="12" font-weight="700">Add to Home Screen</text>
      <rect class="halo" x="199" y="19" width="68" height="42" rx="21" />
      <rect class="target" x="207" y="26" width="52" height="28" rx="14" />
      <text x="233" y="45" text-anchor="middle" font-size="13" font-weight="700">Add</text>
      <g transform="translate(61 72)">
        <image :href="icon" width="48" height="48" clip-path="url(#install-art-icon)" />
        <text x="60" y="21" font-size="13" font-weight="700">Suspicious Keeper</text>
        <rect class="line" x="60" y="30" width="96" height="8" rx="4" />
      </g>
      <text x="61" y="152" font-size="13">Open as Web App</text>
      <rect class="switch" x="217" y="136" width="40" height="23" rx="11.5" />
      <circle class="knob" cx="245" cy="147.5" r="8.5" />
    </template>

    <!-- Android: top of the screen -->
    <template v-else-if="name === 'android-menu' || name === 'android-add'">
      <rect class="phone" x="45" y="16" width="230" height="204" rx="24" />
      <rect class="control" x="61" y="34" width="168" height="32" rx="16" />
      <text x="77" y="54" font-size="11">drineruu.github.io</text>
      <circle v-if="name === 'android-menu'" class="halo" cx="251" cy="50" r="22" />
      <circle v-if="name === 'android-menu'" class="target" cx="251" cy="50" r="15" />
      <g class="fill">
        <circle cx="251" cy="43" r="2.2" />
        <circle cx="251" cy="50" r="2.2" />
        <circle cx="251" cy="57" r="2.2" />
      </g>
      <rect class="line" x="69" y="90" width="120" height="10" rx="5" />
      <rect class="line" x="69" y="112" width="182" height="10" rx="5" />
      <rect class="line" x="69" y="134" width="150" height="10" rx="5" />
    </template>

    <template v-if="name === 'android-add'">
      <rect class="sheet" x="77" y="28" width="190" height="170" rx="12" />
      <circle class="line" cx="98" cy="50" r="6" />
      <rect class="line" x="116" y="45" width="84" height="10" rx="5" />
      <circle class="line" cx="98" cy="76" r="6" />
      <rect class="line" x="116" y="71" width="62" height="10" rx="5" />
      <rect class="target" x="84" y="94" width="176" height="36" rx="8" />
      <rect class="stroke" x="92" y="103" width="12" height="18" rx="3" />
      <path class="stroke" d="M98 108v7m-3.5-3.5h7" />
      <text x="114" y="117" font-size="14" font-weight="700">Add to Home screen</text>
      <circle class="line" cx="98" cy="150" r="6" />
      <rect class="line" x="116" y="145" width="96" height="10" rx="5" />
    </template>

    <!-- Android: confirm -->
    <template v-else-if="name === 'android-confirm'">
      <rect class="phone" x="45" y="-40" width="230" height="260" rx="24" />
      <rect class="sheet" x="59" y="20" width="202" height="140" rx="18" />
      <text x="75" y="46" font-size="14" font-weight="700">Install app</text>
      <g transform="translate(75 58)">
        <image :href="icon" width="48" height="48" clip-path="url(#install-art-icon)" />
        <text x="58" y="21" font-size="13" font-weight="700">Suspicious Keeper</text>
        <rect class="line" x="58" y="30" width="90" height="8" rx="4" />
      </g>
      <text x="142" y="140" text-anchor="middle" font-size="13">Cancel</text>
      <rect class="target" x="177" y="119" width="72" height="32" rx="16" />
      <text x="213" y="140" text-anchor="middle" font-size="13" font-weight="700">Install</text>
    </template>

    <!-- Both: home screen -->
    <template v-else-if="name === 'done'">
      <rect class="phone" x="45" y="16" width="230" height="204" rx="30" />
      <g class="line">
        <rect x="67" y="40" width="40" height="40" rx="10" />
        <rect x="213" y="40" width="40" height="40" rx="10" />
        <rect x="67" y="112" width="40" height="40" rx="10" />
        <rect x="140" y="126" width="40" height="40" rx="10" />
        <rect x="213" y="112" width="40" height="40" rx="10" />
      </g>
      <rect class="target" x="130" y="34" width="60" height="60" rx="16" />
      <g transform="translate(136 40)">
        <image :href="icon" width="48" height="48" clip-path="url(#install-art-icon)" />
      </g>
      <text x="160" y="111" text-anchor="middle" font-size="11" font-weight="700">
        Suspicious Keeper
      </text>
    </template>
  </svg>
</template>

<style scoped>
.install-art text {
  fill: var(--color-ink);
  font-family: var(--font-sans);
}
.phone {
  fill: var(--color-mist);
  stroke: var(--color-ink);
  stroke-width: 3;
}
.sheet,
.control {
  fill: var(--color-panel);
  stroke: var(--color-ink);
  stroke-width: 1.5;
}
.line {
  fill: #cfe2d6;
}
.target {
  fill: var(--color-gold);
  stroke: var(--color-ink);
  stroke-width: 2;
}
.halo {
  fill: var(--color-gold);
  opacity: 0.45;
}
.stroke {
  fill: none;
  stroke: var(--color-ink);
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.fill {
  fill: var(--color-ink);
}
.switch {
  fill: var(--color-pine);
}
.knob {
  fill: var(--color-panel);
}
</style>
