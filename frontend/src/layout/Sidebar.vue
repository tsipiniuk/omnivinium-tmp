<template>
  <div class="layout-menu-container">
    <AppMenu
      :items="model"
      class="layout-menu"
      :root="true"
      @menuitem-click="onMenuItemClick"
    />
  </div>
</template>

<script setup>
  import AppMenu from './AppMenu.vue'
  const props = defineProps({
    model: {
      type: Array,
      default: () => [],
    },
  })

  const emits = defineEmits(['menuitem-click'])
  const onMenuItemClick = (event) => {
    emits('menuitem-click', event)
  }
</script>
