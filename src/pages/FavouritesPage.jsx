import { Link } from 'react-router-dom'
import RecipeGrid from '../components/RecipeGrid'
import EmptyState from '../components/EmptyState'
import { useLanguage } from '../context/LanguageContext'
import { useFavourites } from '../context/FavouritesContext'
import { usePageTitle } from '../hooks/usePageTitle'
import '../styles/recipes.css'

export default function FavouritesPage() {
  const { t } = useLanguage()
  const { favourites, favouriteIds, toggleFavourite, clearFavourites } = useFavourites()
  usePageTitle(t('favourites.title'))

  return (
    <section className="section container">
      <header className="page-head page-head--row">
        <div>
          <h1>{t('favourites.title')}</h1>
          <p className="muted">{t('favourites.subtitle')}</p>
        </div>
        {favourites.length > 0 && (
          <button type="button" className="btn btn--outline" onClick={clearFavourites}>
            {t('favourites.clear')}
          </button>
        )}
      </header>

      {favourites.length === 0 ? (
        <EmptyState title={t('favourites.emptyTitle')} text={t('favourites.emptyText')}>
          <Link to="/recipes" className="btn">
            {t('favourites.browse')}
          </Link>
        </EmptyState>
      ) : (
        <>
          <p className="results-count" role="status">
            {t('favourites.count', { count: favourites.length })}
          </p>
          <RecipeGrid recipes={favourites} favouriteIds={favouriteIds} onToggleFavourite={toggleFavourite} />
        </>
      )}
    </section>
  )
}
