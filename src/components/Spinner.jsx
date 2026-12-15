import { useLanguage } from '../context/LanguageContext'
import '../styles/states.css'

/** Loading state. `role="status"` makes screen readers announce it politely. */
export default function Spinner({ label }) {
  const { t } = useLanguage()

  return (
    <div className="spinner" role="status">
      <span className="spinner__ring" aria-hidden="true" />
      <span>{label ?? t('status.loading')}</span>
    </div>
  )
}
