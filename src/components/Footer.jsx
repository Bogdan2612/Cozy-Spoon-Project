import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import '../styles/footer.css'

export default function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p className="footer__brand">
          <span aria-hidden="true">🍲 </span>
          {t('brand.name')}
        </p>
        <p className="footer__text">{t('footer.text')}</p>
        <p className="footer__text">
          <a href="https://www.themealdb.com/" target="_blank" rel="noreferrer">
            {t('footer.api')}
          </a>
          {' · '}
          <Link to="/recipes">{t('nav.recipes')}</Link>
        </p>
      </div>
    </footer>
  )
}
