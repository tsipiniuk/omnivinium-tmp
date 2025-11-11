import { createI18n } from 'vue-i18n'
import en from '@/locales/en.json' // только один язык!
import { datetimeFormats } from '@/locales/formats/date-time-formats'
import { numberFormats } from '@/locales/formats/number-formats'

export const allLocales = [
  {
    lang: "en",
    name: "English",
  },
  {
    lang: "uk",
    name: "Український",
  },
  {
    lang: "ru",
    name: "Русский",
  },

]

export const i18n = createI18n({
    legacy: false,
    locale: localStorage.getItem('locale') || 'en',
    fallbackLocale: 'en',
    globalInjection: true,
    messages: { en },
    datetimeFormats,
    numberFormats,
})
