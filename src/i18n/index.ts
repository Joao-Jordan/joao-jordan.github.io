import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import pt from './pt.json'
import en from './en.json'

const saved = typeof window !== 'undefined' ? localStorage.getItem('lang') : null
const lng = saved || 'pt'

i18n
  .use(initReactI18next)
  .init({
    resources: {
      pt: { translation: pt },
      en: { translation: en },
    },
    lng,
    fallbackLng: 'pt',
    interpolation: { escapeValue: false },
  })

export default i18n

