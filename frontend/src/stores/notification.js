import { defineStore } from 'pinia'

export const useNotificationStore = defineStore('notification', {
    state: () => ({
        queue: []
    }),
    actions: {
        push({ severity = 'error', summary = 'notifications.errors.unknown', detail = '', rawSummary = false, rawDetail = false }) {
            this.queue.push({
                id: Date.now().toString(),
                life: 4000,
                severity,
                summary,
                detail,
                rawSummary, // флаг, что summary это текст, а не ключ
                rawDetail  // флаг, что detail это текст, а не ключ
            })
        },
        shift() {
            this.queue.shift()
        },
        error(detailKeyOrText, summaryKeyOrText = 'notifications.errors.unknown', raw = false) {
            this.push({
                severity: 'error',
                summary: summaryKeyOrText,
                detail: detailKeyOrText,
                rawSummary: raw,
                rawDetail: raw
            })
        },
        success(detailKeyOrText, summaryKeyOrText = 'notifications.success.saved', raw = false) {
            this.push({
                severity: 'success',
                summary: summaryKeyOrText,
                detail: detailKeyOrText,
                rawSummary: raw,
                rawDetail: raw
            })
        }
    }
})