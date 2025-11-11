import { useI18n } from 'vue-i18n'

export function useLocaleSwitcher(primevue = null) {
  const { locale, availableLocales, setLocaleMessage } = useI18n()

  async function switchLocale(lang) {
    if (!availableLocales.includes(lang)) {
      try {
        const messages = await import(`@/locales/${lang}.json`)
        setLocaleMessage(lang, messages.default ?? messages)
      } catch (e) {
        console.error('Error loading translations', e)
        return
      }
    }
    locale.value = lang
    localStorage.setItem('locale', lang)

    if (primevue) {
      try {
        const pvLocale = await import(`@/locales/core/${lang}.json`)
        primevue.config.locale = pvLocale.default || pvLocale
      } catch (e) {
        primevue.config.locale = {}
      }
    }
  }

  return { switchLocale, locale }
}
