<template>
  <!-- <ConfirmPopup /> -->
  <ConfirmDialog />
  <div :class="containerClass" @click="onWrapperClick">
    <header-menu @menu-toggle="onMenuToggle" />
    <transition name="layout-sidebar">
      <div
        v-show="isSidebarVisible()"
        :class="sidebarClass"
        @click="onSidebarClick"
      >
        <logo />
        <sidebar :model="menu" @menuitem-click="onMenuItemClick" />
      </div>
    </transition>
    <div class="layout-main">
      <router-view />
    </div>
    <app-footer />
  </div>
</template>

<script setup>
  import HeaderMenu from '@/layout/HeaderMenu.vue'
  import Sidebar from './Sidebar.vue'
  import AppFooter from './AppFooter.vue'
  import Logo from './Logo.vue'
  import { useRouter } from 'vue-router'
  import { useI18n } from 'vue-i18n'
  import { ref, computed, watch } from 'vue'
  import { useAuthUserStore } from '@/stores/auth.user'

  const { t } = useI18n({ useScope: 'global' })
  const layoutMode = 'static'
  const layoutColorMode = 'dark'
  const staticMenuInactive = ref(false)
  const overlayMenuActive = ref(false)
  const mobileMenuActive = ref(false)
  const menuClick = ref(false)
  const authUserStore = useAuthUserStore()

  const router = useRouter()

  const menu = computed(() => {
    return [
      {
        label: t('nav.dashboard'),
        icon: 'pi pi-fw pi-home',
        visible: true,
        command: () => {
          router.push('/')
        },
      },
      {
        label: t('nav.assets'),
        icon: 'pi pi-fw pi-list',
        visible: true,
        command: () => {
          router.push('/s-assets')
        },
      },
      {
        label: t('nav.transfers'),
        icon: 'pi pi-fw pi-sort-alt',
        visible: true,
        command: () => {
          router.push('/transfers')
        },
      },
      //{label: 'Аналітика', icon: 'pi pi-fw pi-chart-line', to: '/analytics'},
      {
        label: t('nav.employees'),
        icon: 'pi pi-fw pi-users',
        visible: true,
        command: () => {
          router.push('/employees')
        },
      },
      {
        label: t('nav.storagePlaces'),
        icon: 'pi pi-table',
        visible: true,
        command: () => {
          router.push('/storages')
        },
      },
      {
        label: t('nav.audit'),
        icon: 'pi pi-check-square',
        visible: true,
        command: () => {
          router.push('/audits')
        },
      },
      {
        label: t('nav.settings'),
        icon: 'pi pi-fw pi-cog',
        visible: authUserStore.role?.is_full_access,
        command: () => {
          router.push('/settings/users')
        },
      },
    ]
  })
  const containerClass = computed(() => {
    return [
      'layout-wrapper',
      {
        'layout-overlay': layoutMode === 'overlay',
        'layout-static': layoutMode === 'static',
        'layout-static-sidebar-inactive':
          staticMenuInactive.value && layoutMode === 'static',
        'layout-overlay-sidebar-active':
          overlayMenuActive.value && layoutMode === 'overlay',
        'layout-mobile-sidebar-active': mobileMenuActive.value,
        'p-input-filled': false,
        //'p-ripple-disabled': $primevue.config.ripple === false,
      },
    ]
  })
  const sidebarClass = computed(() => {
    return [
      'layout-sidebar',
      {
        'layout-sidebar-dark': layoutColorMode === 'dark',
        'layout-sidebar-light': layoutColorMode === 'light',
      },
    ]
  })

  // watch(route, ()=> {
  //    menuActive.value = false
  // }),

  // watch(beforeUpdate(), () => {
  //   if (mobileMenuActive.value) addClass(document.body, 'body-overflow-hidden')
  //   else removeClass(document.body, 'body-overflow-hidden')
  // })

  const onWrapperClick = () => {
    if (!menuClick.value) {
      overlayMenuActive.value = false
      mobileMenuActive.value = false
    }
    menuClick.value = false
  }

  const onMenuToggle = () => {
    menuClick.value = true
    if (isDesktop()) {
      if (layoutMode === 'overlay') {
        if (mobileMenuActive.value === true) {
          overlayMenuActive.value = true
        }
        overlayMenuActive.value = !overlayMenuActive.value
        mobileMenuActive.value = false
      } else if (layoutMode === 'static') {
        staticMenuInactive.value = !staticMenuInactive.value
      }
    } else {
      mobileMenuActive.value = !mobileMenuActive.value
    }
    event.preventDefault()
  }
  const onSidebarClick = () => {
    menuClick.value = true
  }
  const onMenuItemClick = (event) => {
    if (event.item && !event.item.items) {
      overlayMenuActive.value = false
      mobileMenuActive.value = false
    }
  }

  const addClass = (element, className) => {
    if (element.classList) element.classList.add(className)
    else element.className += ' ' + className
  }
  const removeClass = (element, className) => {
    if (element.classList) element.classList.remove(className)
    else
      element.className = element.className.replace(
        new RegExp(
          '(^|\\b)' + className.split(' ').join('|') + '(\\b|$)',
          'gi'
        ),
        ' '
      )
  }
  const isDesktop = () => {
    return window.innerWidth > 1024
  }
  const isSidebarVisible = () => {
    if (isDesktop()) {
      if (layoutMode === 'static') return !staticMenuInactive.value
      else if (layoutMode === 'overlay') return overlayMenuActive.value
      else return true
    } else {
      return true
    }
  }
</script>
