<template>
  <div class="layout-logo">
    <img alt="Application Logo" :src="computedLogo" :width="imageWidth" />
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useLayout } from '@/layout/composables/layout'

const DARK_THEME_LOGO = import.meta.env.VITE_LOGO_DARK
const LIGHT_THEME_LOGO = import.meta.env.VITE_LOGO_LIGHT

const { layoutConfig } = useLayout()

const computedLogo = computed(() =>
    layoutConfig.menuTheme === 'light' ? DARK_THEME_LOGO : LIGHT_THEME_LOGO
)

const imageWidth = 150
</script>