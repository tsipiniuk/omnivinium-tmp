import { ref } from 'vue'

export function useServerErrors() {
  const serverErrors = ref({})

  function setServerErrors(error) {
    const details = error?.response?.data?.error?.details || []
    serverErrors.value = details.reduce((acc, { field, message }) => {
      acc[field] = message
      return acc
    }, {})
  }

  function clearServerErrors() {
    serverErrors.value = {}
  }

  return { serverErrors, setServerErrors, clearServerErrors }
}
