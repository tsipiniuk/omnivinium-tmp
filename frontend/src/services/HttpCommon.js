import axios from 'axios'
import router from '@/router'
import { useAuthUserStore } from '@/stores/auth.user'
import { useNotificationStore } from '@/stores/notification'

export const http = axios.create({
    baseURL: import.meta.env.VITE_API,
    headers: { 'Content-Type': 'application/json' },
})

http.interceptors.request.use((config) => {
    const token = localStorage.getItem('token')
    if (token) {
        config.headers['Authorization'] = `Bearer ${token}`
    }
    return config
})

http.interceptors.response.use(
    (response) => response,
    (error) => {
        const status = error.response?.status
        const notify = useNotificationStore()

        if (!error.response) {
            notify.error('notifications.errors.connection')
            return Promise.reject(error)
        }

        if (status === 401) {
            useAuthUserStore().logout()
        } else if (status === 403) {
            notify.error('notifications.errors.forbidden')
        } else if (status === 404) {
            router.push({ name: 'NotFound' })
        } else if ([409, 422, 429].includes(status)) {
            const msg = error.response.data?.error?.message
            notify.error(msg || 'notifications.errors.unprocessable', undefined, !!msg)
        } else if (status === 400) {
            notify.error('notifications.errors.badRequest')
        } else if (status === 500) {
            notify.error('notifications.errors.server')
        }

        return Promise.reject(error)
    }
)

export const handleResponse = (promise) => promise.then((res) => res.data)

export default http
