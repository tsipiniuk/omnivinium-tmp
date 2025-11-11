<template>
  <div class="max-w-4xl mx-auto p-16">
    <Headline :title="$t('user.employee_title')"/>
    <form @submit.prevent="onSubmit">
      <div class="grid gap-6 mb-6 lg:grid-cols-3 mt-4">
        <div>
          <label
              for="lastname"
              class="label-medium">
              {{ $t('user.last_name') }}
          </label>
          <InputText
              id="lastname"
              v-model="form.last_name"
              type="text"
              class="w-full"
          />
        </div>

        <div>
          <label
              for="firstname"
              class="label-medium">
            {{ $t('user.first_name') }}
          </label>
          <InputText
              id="firstname"
              v-model="form.first_name"
              type="text"
              class="w-full"
          />
        </div>

        <div>
          <label
              for="middlename"
              class="label-medium">
            {{ $t('user.middle_name') }}
          </label>
          <InputText
              id="middlename"
              v-model="form.middle_name"
              type="text"
              class="w-full"
          />
        </div>
      </div>

      <div class="grid gap-6 mb-6">
        <div>
          <label
              for="email"
              class="label-medium">
            Email
          </label>
          <InputText
              id="email"
              v-model="form.email"
              type="email"
              class="w-full"
          />
        </div>

        <div>
          <label
              for="password"
              class="label-medium">
            {{ $t('password') }}
          </label>
          <Password
              id="password"
              v-model="form.password"
              fluid
              class="w-full"
          />
        </div>
      </div>

      <div class="flex items-end justify-end mt-6">
        <Button
            icon="pi pi-check"
            label="Зберегти"
            type="submit"
        />
      </div>

    </form>
  </div>
</template>

<script lang="ts">
import UserService from '@/services/UserService'
import {defineComponent, reactive, computed, onMounted} from 'vue'
import {useRoute, useRouter} from 'vue-router'

export default defineComponent({
  components: {},
  setup() {
    const router = useRouter()
    const route = useRoute()
    const id = computed<string>(() => route.params.id as string)

    interface FormState {
      first_name: string
      last_name: string
      middle_name: string
      password: string
      email: string
      edocs_key: string
    }

    const form = reactive<FormState>({
      first_name: '',
      last_name: '',
      middle_name: '',
      password: '',
      email: '',
      edocs_key: ''
    })

    onMounted(() => {
      if (id.value) {
        fetchUser()
      }
    })

    const fetchUser = async () => {
      await new UserService().getUser(id.value).then((res) => {
        form.first_name = res.first_name
        form.last_name = res.last_name
        form.middle_name = res.middle_name
        form.email = res.email
        form.edocs_key = res.edocs_key
      })
    }

    const onSubmit = async () => {
      if (id.value) {
        await new UserService().updateUser(id.value, form).then(() => {
          router.push({name: 'users'})
        })
      } else {
        await new UserService().setUser(form).then(() => {
          router.push({name: 'users'})
        })
      }
    }

    return {form, onSubmit}
  },
})
</script>

<style scoped>
#password {
  width: 100%;
}
</style>
