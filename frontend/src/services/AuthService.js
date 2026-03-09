import http, { handleResponse } from './HttpCommon'
import { i18n } from '@/plugins/i18n'

const AUTH = import.meta.env.VITE_AUTH_API

export default {
  login(credentials) {
    return http.post(`${AUTH}/sign_in`, {
      user: { email: credentials.email, password: credentials.password },
    })
  },

  logout() {
    return handleResponse(http.delete(`${AUTH}/sign_out`))
  },

  resetPassword(email) {
    return handleResponse(
      http.post(`${AUTH}/password`, {
        user: { email },
        locale: i18n.global.locale.value,
      })
    )
  },

  updatePassword(token, password) {
    return http.patch(`${AUTH}/password`, {
      user: {
        reset_password_token: token,
        password,
        password_confirmation: password,
      },
    })
  },
}
