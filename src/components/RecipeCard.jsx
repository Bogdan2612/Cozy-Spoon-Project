import { memo } from 'react'
import { Link } from 'react-router-dom'
import FavouriteButton from './FavouriteButton'
import { useLanguage } from '../context/LanguageContext'
import '../styles/cards.css'

/**
 * One recipe card (the same component is used in the list, favourites and search results).
 * Wrapped in React.memo: it re-renders only when its own props change, not when
 * another card is added to or removed from the favourites.
 */
function RecipeCard({ recipe, isFavourite, onToggleFavourite }) {
  const { t } = useLanguage()

  return (
    <article className="card">
      <div className="card__media">
        {recipe.image ? (
          <img src={recipe.image} alt={recipe.title} width="400" height="300" loading="lazy" />
        ) : (
          <div className="card__placeholder" role="img" aria-label={recipe.title}>
            🍽️
          </div>
        )}
        {recipe.category && <span className="card__badge">{recipe.category}</span>}
        <FavouriteButton recipe={recipe} isFavourite={isFavourite} onToggle={onToggleFavourite} className="card__fav" />
      </div>
      <div className="card__body">
        <h2 className="card__title">
          <Link to={`/recipes/${recipe.id}`}>{recipe.title}</Link>
        </h2>
        <p className="card__meta">
          {recipe.custom ? t('recipes.mine') : recipe.area || ' '}
        </p>
      </div>
    </article>
  )
}

export default memo(RecipeCard)
