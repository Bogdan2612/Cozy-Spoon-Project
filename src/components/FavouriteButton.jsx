import { useLanguage } from '../context/LanguageContext'

/** Heart button. `aria-pressed` tells assistive technology whether the recipe is a favourite. */
export default function FavouriteButton({ recipe, isFavourite, onToggle, className = '' }) {
  const { t } = useLanguage()
  const label = t(isFavourite ? 'fav.remove' : 'fav.add', { title: recipe.title })

  return (
    <button
      type="button"
      className={`fav-btn${isFavourite ? ' fav-btn--active' : ''} ${className}`.trim()}
      aria-pressed={isFavourite}
      aria-label={label}
      onClick={() => onToggle(recipe)}
    >
      <span aria-hidden="true">{isFavourite ? '♥' : '♡'}</span>
    </button>
  )
}
