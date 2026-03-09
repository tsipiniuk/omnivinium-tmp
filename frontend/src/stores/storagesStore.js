import {ref} from "vue";
import {defineStore} from "pinia";
import StorageService from "../services/StorageService";


export const useStoragesStore = defineStore('storages', () => {
    const storages = ref([])
    const loading = ref(false)

    async function fillData() {
        loading.value = true
        try {
            const res = await new StorageService().getStorages()
            storages.value = res.data
        } finally {
            loading.value = false
        }
    }

    return { storages, loading, fillData }
})