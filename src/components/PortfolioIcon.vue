<script setup>
defineProps({ name: { type: String, required: true } })
</script>

<template>
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.7"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    <path
      v-if="name === 'gh'"
      fill="currentColor"
      stroke="none"
      d="M12 .8a11.2 11.2 0 0 0-3.54 21.82c.56.1.77-.24.77-.54v-2.1c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.68.08-.68 1.13.08 1.73 1.16 1.73 1.16 1 .1.72 2.06 3.27 1.41.1-.73.39-1.23.71-1.51-2.5-.28-5.13-1.25-5.13-5.55 0-1.23.44-2.23 1.16-3.02-.12-.28-.5-1.43.11-2.98 0 0 .95-.3 3.08 1.15a10.7 10.7 0 0 1 5.6 0c2.14-1.45 3.08-1.15 3.08-1.15.61 1.55.23 2.7.12 2.98.72.79 1.15 1.79 1.15 3.02 0 4.31-2.63 5.26-5.14 5.54.4.35.76 1.03.76 2.08v3.08c0 .3.2.65.77.54A11.2 11.2 0 0 0 12 .8Z"
    />
    <g v-else-if="name === 'in'">
      <rect x="2" y="2" width="20" height="20" rx="2" />
      <path d="M7 10v7M11 17v-7m0 3a3 3 0 0 1 6 0v4" />
      <circle cx="7" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </g>
    <g v-else-if="name === 'ig'">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </g>
    <g v-else-if="name === 'wa'">
      <path d="M20.5 11.6a8.6 8.6 0 0 1-12.7 7.6L3 20.5l1.3-4.7a8.6 8.6 0 1 1 16.2-4.2Z" />
      <path
        d="m8 7 1.5 3-1 1c1 2 2 3 4 4l1-1 3 1.5c-.5 2-2 2-3 1.5-3-1-6-4-7-7-.5-1 0-2.5 1.5-3Z"
      />
    </g>
    <g v-else-if="name === 'email'">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m3 6 9 7 9-7" />
    </g>
    <g v-else-if="name === 'window'">
      <rect x="2" y="3" width="20" height="18" rx="2" />
      <path d="M2 8h20M6 5.5h.01M9 5.5h.01M6 12h6M6 16h10" />
    </g>
    <g v-else-if="name === 'code'"><path d="m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16" /></g>
    <g v-else-if="name === 'server'">
      <rect x="3" y="3" width="18" height="7" rx="2" />
      <rect x="3" y="14" width="18" height="7" rx="2" />
      <path d="M7 6.5h.01M7 17.5h.01M12 6.5h5M12 17.5h5" />
    </g>
    <g v-else-if="name === 'connect'">
      <rect x="2" y="3" width="6" height="6" rx="1" />
      <rect x="16" y="15" width="6" height="6" rx="1" />
      <path d="M8 6h7a4 4 0 0 1 4 4v5M16 18H9a4 4 0 0 1-4-4V9m11 3 3 3 3-3M2 12l3-3 3 3" />
    </g>
    <g v-else-if="name === 'education'">
      <path d="m2 9 10-5 10 5-10 5-10-5Zm4 2v6c4 3 8 3 12 0v-6M22 9v7" />
    </g>
  </svg>
</template>

<style scoped>
svg {
  width: 22px;
  height: 22px;
  flex-shrink: 0;
}
</style>
