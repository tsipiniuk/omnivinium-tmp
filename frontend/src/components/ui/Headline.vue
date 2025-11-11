<template>
  <div>
    <h3 class="text-surface-900 dark:text-surface-0 text-2xl font-semibold"> {{ title }}</h3>
    <div class="text-surface-500 dark:text-surface-0">{{ description }}</div>
  </div>
</template>

<script setup>
const props = defineProps({
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    default: '',
  },
})
</script>
