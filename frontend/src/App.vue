<template>
  <component :is="layout">
    <router-view />
  </component>
  <ToastListener />
</template>

<script setup>
  import { computed, onMounted, watch } from 'vue'
  import { useRouter, useRoute } from 'vue-router'
  import { usePrimeVue } from 'primevue/config'
  import { useI18n } from 'vue-i18n'
  import { useLocaleSwitcher } from '@/composables/useLocaleSwitcher'
  import ToastListener from '@/components/ToastListener.vue'

  const defaultLayout = 'default'
  const { locale } = useI18n()
  const { currentRoute } = useRouter()
  const primevue = usePrimeVue()
  const layout = computed(
    () => `${currentRoute.value.meta.layout || defaultLayout}-layout`
  )

  const { switchLocale } = useLocaleSwitcher(primevue)
  const route = useRoute()

  onMounted(() => {
    const initialLocale =
      route.query.locale || localStorage.getItem('locale') || locale.value
    switchLocale(initialLocale)
  })

  watch(
    () => route.query.locale,
    (newLocale, oldLocale) => {
      if (newLocale && newLocale !== locale.value) {
        switchLocale(newLocale)
      }
    }
  )

  watch(locale, (val) => {
    switchLocale(val)
  })
</script>
