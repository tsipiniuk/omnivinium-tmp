import axios from 'axios'
import router from '@/router'
import {useAuthUserStore} from '@/stores/auth.user'
import {apiErrorHandler} from '@/composables/useApiErrorHandler'


export const http = axios.create({
    baseURL: import.meta.env.VITE_API,
    headers: {
        'Content-Type': 'application/json',
    },
})

http.interceptors.request.use((config) => {
    const token = localStorage.getItem('token')
    if (token) {
        config.headers['Authorization'] = token
    }
    return config
})

http.interceptors.response.use(
    response => response,
    error => {
        const authUserStore = useAuthUserStore()
        if (!error.response) {
            // Нет ответа сервера - уведомим пользователя
            apiErrorHandler(error)
        } else if (error.response.status === 401) {
            authUserStore.logout()
        } else if (error.response.status === 404) {
            router.push({name: 'NotFound'})
        } else if ([400, 500].includes(error.response.status)) {
            apiErrorHandler(error)
        }
        return Promise.reject(error)
    }
)

export function handleResponse(promise) {
    return promise.then(res => res.data)
        .catch(error => {
            // Здесь можно, если требуется, добавить доп. обработку локальных бизнес-ошибок,
            throw error
        })
}
