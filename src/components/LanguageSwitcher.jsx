import { useLanguage } from '../context/LanguageContext'

export default function LanguageSwitcher() {
  const { t, toggleLanguage } = useLanguage()

  return (
    <button type="button" className="icon-btn icon-btn--text" onClick={toggleLanguage} aria-label={t('lang.switch')}>
      <span aria-hidden="true">{t('lang.code')}</span>
    </button>
  )
}
