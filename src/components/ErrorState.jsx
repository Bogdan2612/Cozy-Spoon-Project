import { useLanguage } from '../context/LanguageContext'
import '../styles/states.css'

/** Error state with a "Try again" button. */
export default function ErrorState({ title, message, onRetry }) {
  const { t } = useLanguage()

  return (
    <div className="state state--error" role="alert">
      <h2 className="state__title">{title ?? t('status.errorTitle')}</h2>
      <p>{message ?? t('status.errorText')}</p>
      {onRetry && (
        <button type="button" className="btn" onClick={onRetry}>
          {t('status.retry')}
        </button>
      )}
    </div>
  )
}
