import { useLanguage } from '../context/LanguageContext'
import '../styles/filters.css'

/** Category chips. `selected` is "all" or a category name. */
export default function CategoryFilter({ categories, selected, onSelect }) {
  const { t } = useLanguage()
  const items = ['all', ...categories]

  return (
    <div role="group" aria-label={t('recipes.categories')} className="chips">
      {items.map((name) => (
        <button
          key={name}
          type="button"
          className={`chip${selected === name ? ' chip--active' : ''}`}
          aria-pressed={selected === name}
          onClick={() => onSelect(name)}
        >
          {name === 'all' ? t('recipes.all') : name}
        </button>
      ))}
    </div>
  )
}
