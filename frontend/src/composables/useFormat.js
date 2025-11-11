import { useI18n } from 'vue-i18n'

export default function useFormat() {
  const { d } = useI18n({ useScope: 'global' })

  function dateFormatString(date, format = 'short') {
    const parsedDate = new Date(date);
    if (isNaN(parsedDate)) {
      return ''
    }
    return d(parsedDate, format)
  }

  function formatedCurrency(amount = 0, currency = 'USD', locale = 'en-US') {
    amount = amount ?? 0;
    currency = currency ?? 'USD';
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: currency
    }).format(amount)
  }

  return {
    dateFormatString,
    formatedCurrency,
  }
}
