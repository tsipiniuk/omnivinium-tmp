import {ref} from "vue";
import {defineStore} from "pinia";
import StorageService from "../services/StorageService";


export const useStoragesStore = defineStore('storages', () => {
    const storages = ref([])
    const loading = ref(false)

    async function fillData() {
        loading.value = true
        await new StorageService()
            .getStorages()
            .then((res) => {
                storages.value = res.data
            })
            .finally(() => (loading.value = false))
    }

    return { storages, loading, fillData }
})