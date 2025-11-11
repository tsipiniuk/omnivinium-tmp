<template>
  <div v-if="hasUser" class="flex items-center">
    <UserAvatarIcon :user="user" />
    <div class="pl-2">
      <div>
        {{ fullName }}
      </div>
      <div
        v-if="user.department && showDepartment"
        class="text-sm text-surface-500 dark:text-surface-0 multiline"
      >
        {{ user.department.name }}
      </div>
    </div>
  </div>
</template>

<script setup>
  import { computed, toRefs } from 'vue'
  import UserAvatarIcon from '@/components/ui/UserAvatarIcon.vue'

  const props = defineProps({
    user: {
      type: Object,
      default: () => ({}),
    },
    showDepartment: {
      type: Boolean,
      default: false,
    },
  })

  const { user, showDepartment } = toRefs(props)

  const hasUser = computed(
    () =>
      user.value &&
      (user.value.last_name || user.value.first_name || user.value.middle_name)
  )

  const fullName = computed(() => {
    const { last_name = '', first_name = '', middle_name = '' } = user.value
    return [last_name, first_name, middle_name].filter(Boolean).join(' ')
  })
</script>

<style scoped>
  .avatar {
    background-color: #2196f3;
    color: #ffffff;
    padding: 1.2rem;
  }
</style>
