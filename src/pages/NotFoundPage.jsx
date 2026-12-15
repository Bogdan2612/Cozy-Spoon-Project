import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import { usePageTitle } from '../hooks/usePageTitle'

export default function NotFoundPage() {
  const { t } = useLanguage()
  usePageTitle(t('notFound.title'))

  return (
    <section className="section container not-found">
      <p className="not-found__code" aria-hidden="true">
        404
      </p>
      <h1>{t('notFound.title')}</h1>
      <p>{t('notFound.text')}</p>
      <Link to="/" className="btn">
        {t('notFound.home')}
      </Link>
    </section>
  )
}
