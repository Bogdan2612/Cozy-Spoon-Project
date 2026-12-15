import { useCallback, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import SearchBar from '../components/SearchBar'
import CategoryFilter from '../components/CategoryFilter'
import SortSelect from '../components/SortSelect'
import RecipeGrid from '../components/RecipeGrid'
import Spinner from '../components/Spinner'
import ErrorState from '../components/ErrorState'
import EmptyState from '../components/EmptyState'
import { useLanguage } from '../context/LanguageContext'
import { useFavourites } from '../context/FavouritesContext'
import { useCustomRecipes } from '../context/CustomRecipesContext'
import { useDebounce } from '../hooks/useDebounce'
import { useFetch } from '../hooks/useFetch'
import { usePageTitle } from '../hooks/usePageTitle'
import { fetchCategories, searchRecipes, FALLBACK_CATEGORIES } from '../api/mealdb'
import { filterCustomRecipes, sortRecipes } from '../utils/recipes'
import '../styles/recipes.css'

const PAGE_SIZE = 12

export default function RecipesPage() {
  const { t } = useLanguage()
  usePageTitle(t('recipes.title'))
  const [searchParams] = useSearchParams()

  // useState: the controls of the page. The start values can come from the URL (?q= and ?category=).
  const [query, setQuery] = useState(searchParams.get('q') ?? '')
  const [category, setCategory] = useState(searchParams.get('category') ?? 'all')
  const [sortKey, setSortKey] = useState('default')

  // The API is called only after the user stops typing for 400 ms.
  const debouncedQuery = useDebounce(query, 400)

  const loader = useCallback(
    (signal) => searchRecipes({ query: debouncedQuery, category }, signal),
    [debouncedQuery, category],
  )
  const { data, loading, error, reload } = useFetch(loader)
  const categoriesRequest = useFetch(fetchCategories)

  const { favouriteIds, toggleFavourite } = useFavourites()
  const { customRecipes } = useCustomRecipes()

  const categoryNames = categoriesRequest.data
    ? categoriesRequest.data.map((item) => item.name)
    : FALLBACK_CATEGORIES

  // useMemo: filtering and sorting run again only when one of the inputs changes.
  const recipes = useMemo(() => {
    const own = filterCustomRecipes(customRecipes, { query: debouncedQuery, category })
    return sortRecipes([...own, ...(data ?? [])], sortKey)
  }, [customRecipes, data, debouncedQuery, category, sortKey])

  const resetFilters = () => {
    setQuery('')
    setCategory('all')
    setSortKey('default')
  }

  const hasFilters = query !== '' || category !== 'all' || sortKey !== 'default'
  const showList = recipes.length > 0
  const isFirstLoad = loading && !data

  return (
    <section className="section container">
      <header className="page-head">
        <h1>{t('recipes.title')}</h1>
        <p className="muted">{t('recipes.subtitle')}</p>
      </header>

      <div className="toolbar">
        <SearchBar
          id="recipes-search"
          label={t('recipes.searchLabel')}
          value={query}
          onChange={setQuery}
          placeholder={t('recipes.searchPlaceholder')}
        />
        <SortSelect id="recipes-sort" value={sortKey} onChange={setSortKey} />
      </div>

      <CategoryFilter categories={categoryNames} selected={category} onSelect={setCategory} />

      {isFirstLoad && !showList && <Spinner />}
      {error && !showList && <ErrorState onRetry={reload} />}
      {!loading && !error && !showList && (
        <EmptyState>
          {hasFilters && (
            <button type="button" className="btn btn--outline" onClick={resetFilters}>
              {t('recipes.reset')}
            </button>
          )}
        </EmptyState>
      )}

      {showList && (
        // `key` resets the "show more" counter every time the filters change.
        <ResultsList
          key={`${debouncedQuery}|${category}|${sortKey}`}
          recipes={recipes}
          favouriteIds={favouriteIds}
          onToggleFavourite={toggleFavourite}
          refreshing={loading}
        />
      )}
    </section>
  )
}

function ResultsList({ recipes, favouriteIds, onToggleFavourite, refreshing }) {
  const { t } = useLanguage()
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)
  const visible = recipes.slice(0, visibleCount)

  return (
    <>
      <p className="results-count" role="status">
        {refreshing ? t('status.loading') : t('recipes.results', { shown: visible.length, total: recipes.length })}
      </p>
      <RecipeGrid recipes={visible} favouriteIds={favouriteIds} onToggleFavourite={onToggleFavourite} />
      {visibleCount < recipes.length && (
        <div className="center">
          <button type="button" className="btn btn--outline" onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}>
            {t('recipes.showMore')}
          </button>
        </div>
      )}
    </>
  )
}
