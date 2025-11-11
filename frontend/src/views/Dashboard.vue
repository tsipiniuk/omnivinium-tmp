<template>
  <div v-if="loading">
    <Spinner />
  </div>
  <div v-else class="grid">
    <h1>Hello</h1>
  </div>
</template>

<script setup>
  import { onMounted, ref } from 'vue'
  // eslint-disable-next-line @typescript-eslint/no-unused-vars

  import Spinner from '@/components/ui/Spinner.vue'

  const loading = ref(false)

  onMounted(() => {
    //fetchAnalytics()
  })

  const analytics = ref({})


  const fetchAnalytics = async () => {
    loading.value = true
  }
</script>
