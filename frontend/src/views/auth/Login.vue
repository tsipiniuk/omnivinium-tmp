<template>
  <div class="flex items-center justify-center min-h-screen bg-gray-100">
    <div class="bg-white rounded-lg shadow-lg p-10 max-w-md w-full">
      <Message v-if="errorMessage" severity="error" :closable="false" class="mb-5">
        {{ errorMessage }}
      </Message>
      <div>
        <form class="space-y-6" @submit.prevent="onSubmit">
          <div>
            <label for="email1" class="block text-gray-800 text-lg font-semibold mb-2">Email</label>
            <input
                id="login"
                v-model="email"
                type="email"
                placeholder="Email"
                class="w-full border border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 py-3 px-4 text-gray-900"
                required
            />
          </div>
          <div>
            <label for="password1" class="block text-gray-800 text-lg font-semibold mb-2">Password</label>
            <input
                id="password"
                v-model="password"
                type="password"
                :placeholder="$t('login.password')"
                class="w-full border border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 py-3 px-4 text-gray-900"
                required
            />
          </div>
          <Button type="submit" :label="$t('login.login')" :loading="loading"
                  class="w-full py-3 text-xl bg-green-500 text-white rounded-lg hover:bg-green-600 transition"/>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthUserStore } from '@/stores/auth.user'

const authUserStore = useAuthUserStore()
const router = useRouter()

const email = ref('')
const password = ref('')
const errorMessage = ref('')
const loading = ref(false)

const onSubmit = async () => {
  errorMessage.value = ''
  loading.value = true
  try {
    await authUserStore.login({ email: email.value, password: password.value })
    router.push('/')
  } catch (err: any) {
    password.value = ''
    errorMessage.value = err?.response?.data?.error?.message || 'Invalid email or password'
  } finally {
    loading.value = false
  }
}
</script>
