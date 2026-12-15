import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import SearchBar from '../components/SearchBar'
import Spinner from '../components/Spinner'
import ErrorState from '../components/ErrorState'
import { useLanguage } from '../context/LanguageContext'
import { useFetch } from '../hooks/useFetch'
import { usePageTitle } from '../hooks/usePageTitle'
import { fetchCategories, fetchRandomRecipe, FALLBACK_CATEGORIES } from '../api/mealdb'
import '../styles/home.css'

export default function HomePage() {
  const { t } = useLanguage()
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  usePageTitle('')

  // Same custom hook, used here for two independent requests.
  const featured = useFetch(fetchRandomRecipe)
  const categories = useFetch(fetchCategories)
  const categoryNames = categories.data ? categories.data.map((item) => item.name) : FALLBACK_CATEGORIES

  const handleSubmit = (event) => {
    event.preventDefault()
    const text = query.trim()
    navigate(text ? `/recipes?q=${encodeURIComponent(text)}` : '/recipes')
  }

  const recipe = featured.data

  return (
    <>
      <section className="hero">
        <div className="container hero__inner">
          <p className="eyebrow">{t('home.eyebrow')}</p>
          <h1>{t('home.title')}</h1>
          <p className="hero__subtitle">{t('home.subtitle')}</p>
          <form className="hero__form" onSubmit={handleSubmit} role="search">
            <SearchBar
              id="home-search"
              label={t('home.searchLabel')}
              value={query}
              onChange={setQuery}
              placeholder={t('home.searchPlaceholder')}
            />
            <button type="submit" className="btn">
              {t('home.searchButton')}
            </button>
          </form>
        </div>
      </section>

      <section className="section container" aria-labelledby="featured-title">
        <div className="section__head">
          <div>
            <h2 id="featured-title">{t('home.featuredTitle')}</h2>
            <p className="muted">{t('home.featuredText')}</p>
          </div>
          <button type="button" className="btn btn--outline" onClick={featured.reload}>
            {t('home.another')}
          </button>
        </div>

        {featured.loading && <Spinner />}
        {featured.error && <ErrorState onRetry={featured.reload} />}
        {!featured.loading && recipe && (
          <article className="featured">
            <img src={recipe.image} alt={recipe.title} width="400" height="300" />
            <div className="featured__body">
              <p className="card__badge card__badge--inline">{recipe.category}</p>
              <h3>{recipe.title}</h3>
              <p className="muted">{recipe.area}</p>
              <Link to={`/recipes/${recipe.id}`} className="btn">
                {t('home.open')}
              </Link>
            </div>
          </article>
        )}
      </section>

      <section className="section section--alt" aria-labelledby="categories-title">
        <div className="container">
          <h2 id="categories-title">{t('home.categoriesTitle')}</h2>
          <p className="muted">{t('home.categoriesText')}</p>
          <ul className="tiles">
            {categoryNames.map((name) => (
              <li key={name}>
                <Link className="tile" to={`/recipes?category=${encodeURIComponent(name)}`}>
                  {name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section container" aria-labelledby="steps-title">
        <h2 id="steps-title">{t('home.stepsTitle')}</h2>
        <ol className="steps">
          {[1, 2, 3].map((number) => (
            <li key={number} className="steps__item">
              <span className="steps__number" aria-hidden="true">
                {number}
              </span>
              <h3>{t(`home.step${number}Title`)}</h3>
              <p>{t(`home.step${number}Text`)}</p>
            </li>
          ))}
        </ol>
      </section>
    </>
  )
}
