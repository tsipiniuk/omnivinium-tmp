import axios from 'axios'

const API_URL = import.meta.env.VITE_AUTH_API
import { i18n } from '@/plugins/i18n'

export default class AuthService {
  login(user) {
    const data = JSON.stringify({
      user: {
        email: user.login,
        password: user.password,
      },
    })
    return axios.post(API_URL + '/sign_in', data, {
      headers: {
        'Content-Type': 'application/json',
      },
    })
  }

  logout() {
    const token = localStorage.getItem('token')
    if (token) {
      axios.delete(API_URL + '/sign_out', {
        headers: {
          Authorization: token,
          'Content-Type': 'application/json',
        },
      })
    }
    //return new Promise((resolve, reject))
  }

  resetPassword(email) {
    const data = {
      user: {
        email: email,
      },
      locale: i18n.global.locale.value,
    }
    return axios.post(API_URL + '/password', data, {
      headers: {
        'Content-Type': 'application/json',
      },
    })
  }

  updatePassword(token, password) {
    console.log(token, password)
    const data = {
      user: {
        reset_password_token: token,
        password: password,
        password_confirmation: password,
      },
    }
    console.log(data)
    return axios.patch(API_URL + '/password', data, {
      headers: {
        'Content-Type': 'application/json',
      },
    })
  }

  register(user) {
    const data = {
      user: {
        first_name: user.first_name,
        last_name: user.last_name,
        phone: user.phone,
        company: user.company_name,
        email: user.email,
        password: user.password,
      },
      locale: i18n.global.locale.value,
    }
    return axios.post(API_URL, data)
  }

  partnerNetCode(code) {
    const data = {
      code: code,
    }
    return axios
      .post(API_URL + '/auth/partner-net/callback', data, {
        headers: {
          'Content-Type': 'application/json',
        },
      })
      .then((res) => res.data)
  }
}
