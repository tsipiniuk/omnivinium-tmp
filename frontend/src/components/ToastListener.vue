<template>
  <Toast />
</template>

<script setup>
  import { watch } from 'vue'
  import { useToast } from 'primevue/usetoast'
  import { useNotificationStore } from '@/stores/notification'
  import { useI18n } from 'vue-i18n'

  const { t } = useI18n()
  const toast = useToast()
  const store = useNotificationStore()

  watch(
    () => store.queue.length,
    () => {
      while (store.queue.length > 0) {
        const item = store.queue[0]
        toast.add({
          ...item,
          summary: item.rawSummary ? item.summary : t(item.summary),
          detail: item.rawDetail ? item.detail : t(item.detail),
        })
        store.shift()
      }
    }
  )
</script>
