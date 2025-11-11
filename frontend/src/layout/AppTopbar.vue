<script setup>
import {useLayout} from '@/layout/composables/layout';
import {computed, ref} from 'vue';

const {t} = useI18n({useScope: 'global'})
import {useI18n} from "vue-i18n";
import {useAuthUserStore} from "@/stores/auth.user";
import {useRouter} from "vue-router";
import UserAvatarIcon from "@/components/ui/UserAvatarIcon.vue";


const {layoutState, isDarkTheme, onMenuToggle, onConfigSidebarToggle} = useLayout();
const menu = ref(null)
const fastMenu = ref(null)
const authUserStore = useAuthUserStore()
const router = useRouter()
const onUserMenuToggle = (event) => {
  emit('menu-toggle', event)
}

const onUserToggle = (event) => {
  menu.value.toggle(event)
}

const onFastMenuToggle = (event) => {
  fastMenu.value.toggle(event)
}

const userMenuItems = computed(() => {
  return [
    {
      label: t('nav.profile'),
      icon: 'pi pi-user-edit',
      command: () => {
        router.push('/me')
      },
    },
    {
      label: t('nav.logout'),
      icon: 'pi pi-sign-out',
      command: () => {
        onLogout()
      },
    }
  ]
})

const fastMenuItems = computed(() => {
  return [
    // {
    //   label: t('transfer.checkin'),
    //   icon: 'pi pi-arrow-down',
    //   command: () => { router.push({ name: 'checkin-new' }) },
    // },
   
  ]
})


const notificationsBars = computed(() => {
  return [
    // {
    //   id: 'inbox',
    //   label: t('notifications.inbox'),
    //   //badge: '1'
    // },
    // {
    //   id: 'archived',
    //   label: t('notifications.archived'),
    // }
  ];
})

const selectedNotificationBar = ref('inbox');
const notificationMessages = ref(
    [
      // {
      //   name: 'Lucas Brown',
      //   description: 'Your appointment with Dr. Anderson has been confirmed for October 12th at 10:00 AM.',
      //   time: '1 week ago',
      //   new: true
      // },
    ]
)


const userName = computed(() => {
  return authUserStore.fullName
})

const companyName = computed(() => {
  return authUserStore.companyName
})

const onOpenNotification = () => {
  console.log(selectedNotificationBar.value)
}
const onClickNotificationBar = (id) => {
  selectedNotificationBar.value = id
}

const onLogout = () => {
  authUserStore.logout()
}

</script>

<template>
  <div class="layout-topbar">
    <div class="topbar-left">
      <a tabindex="0" class="menu-button" @click="onMenuToggle">
        <i class="pi pi-chevron-left"/>
      </a>
      <span class="topbar-separator"/>
      <img class="mobile-logo" :src="`/assets/images/logo-${isDarkTheme ? 'white' : 'dark'}.svg`" alt="logo"/>
    </div>

    <div class="topbar-right">
      <ul class="topbar-menu">
        <li class="profile-item static sm:relative">
          <a
              class="!bg-none !border-none !outline-none"
              aria-haspopup="true" aria-controls="overlay_menu"
              @click="onUserToggle"
              v-styleclass="{ selector: '@next', enterFromClass: 'hidden', enterActiveClass: 'animate-scalein', leaveActiveClass: 'animate-fadeout', leaveToClass: 'hidden', hideOnOutsideClick: true }"
          >
            <div class="">
              <strong>{{ userName }}</strong>
              <div class="text-sm"> {{ companyName }}</div>
            </div>
          </a>
          <Menu ref="menu" id="overlay_menu" :model="userMenuItems" :popup="true">
            <template #start>
              <div class="flex items-center p-4">
                <Avatar image="/assets/images/user.png" pt:image:class="!rounded-lg" class="!w-10 !h-10"/>
                <div class="ml-2">
                  <strong>{{ userName }}</strong>
                  <div class="text-sm"> {{ companyName }}</div>
                </div>
              </div>
            </template>
          </Menu>
        </li>
      </ul>
    </div>
  </div>
</template>
