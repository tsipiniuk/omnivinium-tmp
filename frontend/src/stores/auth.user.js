import { defineStore } from 'pinia'
import AuthService from '@/services/AuthService'
import UserService from '@/services/UserService'
import router from '@/router'

const user = JSON.parse(localStorage.getItem('user'))

const initialState = user
  ? { status: { loggedIn: true }, user }
  : { status: { loggedIn: false }, user: {} }

export const useAuthUserStore = defineStore('authUser', {
  state: () => initialState,
  getters: {
    fullName: (state) => `${state?.user?.last_name} ${state?.user?.first_name}`,
    // companyName: (state) => `${state?.user?.company?.name}`,
    // role: (state) => state?.user?.role,
    userObject: (state) => state?.user,
  },

  actions: {
    login(user) {
      return new AuthService()
        .login(user)
        .then((response) => {
          if (response.headers.authorization) {
            const user = JSON.stringify(response.data)
            this.status.loggedIn = true
            this.user = response.data
            localStorage.setItem('token', response.headers.authorization)
            localStorage.setItem('user', user)
            localStorage.setItem('locale', response.data.locale)
          }
        })
        .catch((error) => {
          this.status.loggedIn = false
          this.user = {}
          throw error.response
        })
    },

    logout() {
      localStorage.removeItem('user')
      localStorage.removeItem('token')
      this.status.loggedIn = false
      this.user = {}
      new AuthService().logout()
      router.push('/login')
    },

    register(user) {
      return new AuthService().register(user).then(
        (response) => {
          if (response.headers.authorization) {
            const user = JSON.stringify(response.data)
            this.status.loggedIn = true
            this.user = response.data
            localStorage.setItem('token', response.headers.authorization)
            localStorage.setItem('user', user)
            localStorage.setItem('locale', response.data.locale)
          }
        },
        (error) => {
          this.status.loggedIn = false
          this.user = {}
          throw error.response
        }
      )
    },

    updateProfile(user) {
      localStorage.setItem('user', JSON.stringify(user))
      localStorage.setItem('locale', user.locale)
      return new UserService().updateUser(user.uuid, user)
    },

    updateCompany(company) {
      Object.assign(this.user.company, company)
      this.user.company_attributes = company
      localStorage.setItem('user', JSON.stringify(this.user))
      return new UserService().updateUser(this.user.uuid, this.user)
    },

    updatePassword({ token, password }) {
      return new AuthService()
        .updatePassword(token, password)
        .then((response) => {
          if (response.headers.authorization) {
            const user = JSON.stringify(response.data)
            this.status.loggedIn = true
            this.user = response.data
            localStorage.setItem('token', response.headers.authorization)
            localStorage.setItem('user', user)
            localStorage.setItem('locale', response.data.locale)
          }
        })
        .catch((error) => {
          this.status.loggedIn = false
          this.user = {}
          throw error.response
        })
    },
  },
})
