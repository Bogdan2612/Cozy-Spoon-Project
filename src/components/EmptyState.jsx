import { useLanguage } from '../context/LanguageContext'
import '../styles/states.css'

/** Empty state: no results. Extra buttons or links can be passed as children. */
export default function EmptyState({ title, text, children }) {
  const { t } = useLanguage()

  return (
    <div className="state">
      <p className="state__icon" aria-hidden="true">
        🥣
      </p>
      <h2 className="state__title">{title ?? t('status.emptyTitle')}</h2>
      <p>{text ?? t('status.emptyText')}</p>
      {children}
    </div>
  )
}
