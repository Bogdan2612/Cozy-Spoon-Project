import { createContext, useCallback, useContext, useEffect, useMemo } from 'react'
import { translations } from '../i18n/translations'
import { useLocalStorage } from '../hooks/useLocalStorage'

const LanguageContext = createContext(null)

/** Global state #2: interface language (en / ru) and the t() function that translates keys. */
export function LanguageProvider({ children }) {
  const [language, setLanguage] = useLocalStorage('cs_language', 'en')

  useEffect(() => {
    document.documentElement.setAttribute('lang', language)
  }, [language])

  const toggleLanguage = useCallback(() => setLanguage((current) => (current === 'en' ? 'ru' : 'en')), [setLanguage])

  // t('recipes.results', { shown: 12, total: 40 }) -> "Showing 12 of 40 recipes"
  const t = useCallback(
    (key, params = {}) => {
      const text = translations[language][key] ?? translations.en[key] ?? key
      return text.replace(/\{(\w+)\}/g, (match, name) => (name in params ? params[name] : match))
    },
    [language],
  )

  const value = useMemo(() => ({ language, toggleLanguage, t }), [language, toggleLanguage, t])

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) throw new Error('useLanguage must be used inside <LanguageProvider>')
  return context
}
