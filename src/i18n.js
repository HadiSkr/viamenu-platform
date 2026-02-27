import { createI18n } from 'vue-i18n'
import en from './locales/en.json'
import fr from './locales/fr.json'
import es from './locales/es.json'

const messages = {
  en,
  fr,
  es
}

const i18n = createI18n({
  legacy: false, // you must set `false` to use Composition API
  locale: 'en', // set default locale
  fallbackLocale: 'en', // fallback locale
  messages
})

export default i18n