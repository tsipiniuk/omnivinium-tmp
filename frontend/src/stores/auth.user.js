import { defineStore } from 'pinia'
import AuthService from '@/services/AuthService'
import UserService from '@/services/UserService'
import router from '@/router'

export const useAuthUserStore = defineStore('authUser', {
  state: () => ({
    user: JSON.parse(localStorage.getItem('user') || 'null'),
    status: { loggedIn: !!localStorage.getItem('token') },
  }),

  getters: {
    fullName: (state) => `${state.user?.last_name ?? ''} ${state.user?.first_name ?? ''}`.trim(),
    userObject: (state) => state.user,
    can: (state) => (code) => {
      if (state.user?.role?.is_full_access) return true
      return state.user?.granted_codes?.includes(code) ?? false
    },
    isAdmin: (state) =>
      state.user?.role?.is_full_access ||
      state.user?.role?.role_type === 'ADMINISTRATOR',
  },

  actions: {
    async login(credentials) {
      const response = await AuthService.login(credentials)
      const { token, user } = response.data
      this.user = user
      this.status.loggedIn = true
      localStorage.setItem('token', token)
      localStorage.setItem('user', JSON.stringify(user))
      if (user.locale) localStorage.setItem('locale', user.locale)
    },

    logout() {
      AuthService.logout().catch(() => {})
      this.user = null
      this.status.loggedIn = false
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      router.push('/login')
    },

    updateProfile(user) {
      localStorage.setItem('user', JSON.stringify(user))
      if (user.locale) localStorage.setItem('locale', user.locale)
      return UserService.updateUser(user.id, user)
    },
  },
})
