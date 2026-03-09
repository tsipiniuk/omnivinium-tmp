<template>
  <div class="max-w-4xl mx-auto p-16">
    <Headline :title="$t('user.my_profile')"/>
    <form @submit.prevent="onSubmit">
      <div class="grid gap-6 mt-4">


        <div>
          <label for="first-name">{{ $t('user.first_name') }}</label>
          <InputText
              id="first-name"
              v-model="user.first_name"
              class="w-full"
          />
        </div>
        <div>
          <label for="middle-name">{{
              $t('user.middle_name')
            }}</label>
          <InputText
              id="middle-name"
              v-model="user.middle_name"
              class="inputfield w-full"
          />
        </div>
        <div>
          <label for="last-name">{{ $t('user.last_name') }}</label>
          <InputText
              id="last-name"
              v-model="user.last_name"
              class="inputfield w-full"
          />
        </div>
        <div>
          <label for="email">Email</label>
          <InputText
              id="email"
              v-model="user.email"
              class="inputfield w-full"
          />
        </div>
        <div>
          <label for="last-name">{{ $t('locale') }}</label>
          <Select
              v-model="user.locale"
              :options="allLocales"
              optionValue="lang"
              optionLabel="name"
              class="inputfield w-full"
          />
        </div>
        <div>
          <label for="password">{{ $t('password') }}</label>
          <Password
              id="password"
              v-model="user.password"
              class="inputfield w-full"
              input-style="width: 100%"
          />
        </div>
      </div>


      <div class="text-right mt-3">
        <Button type="submit" icon="pi pi-check" :label="$t('save')"/>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
import {useAuthUserStore} from '@/stores/auth.user'
import {allLocales} from '@/plugins/i18n'
import {storeToRefs} from 'pinia'
import {useNotificationStore} from '@/stores/notification'

const authUserStore = useAuthUserStore()
const {user} = storeToRefs(authUserStore)
const notify = useNotificationStore()

const onSubmit = () => {
  authUserStore
      .updateProfile(user.value)
      .then(() => {
        notify.success('employee.notification.success_profile_updated')
      })
      .catch(() => {
        notify.error('employee.notification.error_profile_updated')
      })
}
</script>
