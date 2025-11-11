<template>
  <div class="flex items-center justify-center min-h-screen bg-gray-100">
    <div class="bg-white rounded-lg shadow-lg p-10 max-w-md w-full">
      <transition-group v-if="messages.length" name="p-message" tag="div" class="space-y-2 mb-5">
        <Message
            v-for="(msg, index) in messages"
            :key="index"
            :severity="msg.severity"
            :closable="false"
        >{{ msg.content }}
        </Message>
      </transition-group>
      <div>
        <form class="space-y-6" @submit.prevent="onSubmit(email, password)">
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
          <Button type="submit" :label="$t('login.login')"
                  class="w-full py-3 text-xl bg-green-500 text-white rounded-lg hover:bg-green-600 transition"/>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import {ref} from 'vue'
import {useRouter} from 'vue-router'
import {useAuthUserStore} from '@/stores/auth.user'
import Logo from '@/layout/Logo.vue'
import { PNlogin} from '@/services/partnerNetService'

const DARK_THEME_LOGO = import.meta.env.VITE_LOGO_DARK
const authUserStore = useAuthUserStore()
const router = useRouter()

const email = ref('')
const password = ref('')
const messages = ref<any>([])

const onSubmit = (login: string, passwd: string) => {
  router.push('/')
  // authUserStore
  //     .login({login: login, password: passwd})
  //     .then(() => {
  //       router.push('/')
  //     })
  //     .catch((err) => {
  //       messages.value = []
  //       password.value = ''
  //       err?.data?.errors?.forEach((error: { message: string }) => {
  //         const msg = {severity: 'warn', content: error.message}
  //         messages.value.push(msg)
  //       })
  //     })
}

</script>
