import { useNotificationStore } from '@/stores/notification'

export function apiErrorHandler(error) {
    const notify = useNotificationStore()

    if (!error.response) {
        notify.error('notifications.errors.connection')
        return
    }

    const status = error.response.status
    const msg = error.response.data?.message

    if (status === 400) {
        notify.error(msg ? msg : 'notifications.errors.badRequest')
    } else if (status === 500) {
        notify.error(msg ? msg : 'notifications.errors.server')
    } else {
        notify.error('notifications.errors.unknown')
    }
}