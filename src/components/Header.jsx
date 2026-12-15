import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import ThemeToggle from './ThemeToggle'
import LanguageSwitcher from './LanguageSwitcher'
import { useLanguage } from '../context/LanguageContext'
import { useFavourites } from '../context/FavouritesContext'
import '../styles/header.css'

export default function Header() {
  const { t } = useLanguage()
  const { favourites } = useFavourites()
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  const links = [
    { to: '/', label: t('nav.home'), end: true },
    { to: '/recipes', label: t('nav.recipes') },
    { to: '/favourites', label: t('nav.favourites'), count: favourites.length },
    { to: '/add', label: t('nav.add') },
  ]

  return (
    <header className="header">
      <div className="container header__inner">
        <Link to="/" className="logo" onClick={closeMenu}>
          <span className="logo__icon" aria-hidden="true">
            🍲
          </span>
          <span className="logo__text">{t('brand.name')}</span>
        </Link>

        <nav id="main-nav" className={`nav${menuOpen ? ' nav--open' : ''}`} aria-label={t('nav.main')}>
          <ul className="nav__list">
            {links.map((link) => (
              <li key={link.to}>
                <NavLink to={link.to} end={link.end} className="nav__link" onClick={closeMenu}>
                  {link.label}
                  {link.count > 0 && <span className="nav__badge">{link.count}</span>}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header__tools">
          <LanguageSwitcher />
          <ThemeToggle />
          <button
            type="button"
            className="icon-btn burger"
            aria-expanded={menuOpen}
            aria-controls="main-nav"
            aria-label={t('nav.menu')}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span aria-hidden="true">{menuOpen ? '✕' : '☰'}</span>
          </button>
        </div>
      </div>
    </header>
  )
}
