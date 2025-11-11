<script setup>
import { ref, computed } from 'vue'
import AppMenuItem from './AppMenuItem.vue';
import { useI18n } from 'vue-i18n'
const { t } = useI18n({ useScope: 'global' })
import { useAuthUserStore } from '@/stores/auth.user'

const authUserStore = useAuthUserStore()

const mainMenu = computed(() => {
  return [
    {
        label: t('nav.dashboard'),
        icon: 'pi pi-fw pi-warehouse',
        items: [
          {
            label: t('nav.dashboard'),
            icon: 'pi pi-fw pi-list',
            to: '/'
          },
        ]
    },
    { separator: true },
    {
      label: t('nav.settings'),
      icon: 'pi pi-home',
      items: [
        {
          label: t('nav.settings'),
          icon: 'pi pi-fw pi-cog',
          visible: true,
          to: '/users'
        },
      ]
    }
  ]
})
</script>

<template>
    <ul class="layout-menu">
        <template v-for="(item, i) in  mainMenu" :key="item">
            <AppMenuItem v-if="!item.separator" :item="item" root :index="i" />

            <li v-else class="menu-separator" />
        </template>
    </ul>
</template>
