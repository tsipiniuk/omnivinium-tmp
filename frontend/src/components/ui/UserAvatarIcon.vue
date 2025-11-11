<template>
  <div v-if="hasUser">
    <Avatar
      :label="initials"
      class="p-mr-2 avatar"
      :style="getAvatarStyle()"
      shape="circle"
    />
  </div>
</template>

<script setup>
  import { computed, toRefs } from 'vue'

  const props = defineProps({
    user: {
      type: Object,
      default: () => ({}),
    },
  })

  const { user, showDepartment } = toRefs(props)

  const hasUser = computed(
    () =>
      user.value &&
      (user.value.last_name || user.value.first_name || user.value.middle_name)
  )

  const initials = computed(() => {
    const { last_name = '', first_name = '' } = user.value

    if (!last_name && !first_name) {
      return 'NA'
    }

    const lastNameInitial = last_name ? last_name.charAt(0).toUpperCase() : ''
    const firstNameInitial = first_name
      ? first_name.charAt(0).toUpperCase()
      : ''

    return (lastNameInitial + firstNameInitial).trim() || 'NA'
  })

  const generateAvatarColor = (str) => {
    let hash = 0
    for (let i = 0; i < str.length; i++) {
      hash = str.charCodeAt(i) + ((hash << 5) - hash)
    }
    const hue = Math.abs(hash) % 360
    const saturation = 60 + (hash % 20)
    const lightness = 40 + (hash % 10)
    return `hsl(${hue}, ${saturation}%, ${lightness}%)`
  }

  const getAvatarTextColor = (color) => {
    const hsl = color.match(/\d+/g)
    const lightness = parseInt(hsl[2])
    return lightness > 60 ? '#1a2551' : '#ffffff' // Тёмный текст на светлом фоне, светлый на тёмном
  }

  const getAvatarStyle = () => {
    let backgroundColor = generateAvatarColor(initials.value)
    let textColor = getAvatarTextColor(backgroundColor)
    return {
      backgroundColor: backgroundColor,
      color: textColor,
    }
  }
</script>

<style scoped>
  .avatar {
    background-color: #2196f3;
    color: #ffffff;
    padding: 1.2rem;
  }
</style>
