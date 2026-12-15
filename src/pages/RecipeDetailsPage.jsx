import { useCallback } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import Tabs from '../components/Tabs'
import Spinner from '../components/Spinner'
import ErrorState from '../components/ErrorState'
import EmptyState from '../components/EmptyState'
import FavouriteButton from '../components/FavouriteButton'
import { useLanguage } from '../context/LanguageContext'
import { useFavourites } from '../context/FavouritesContext'
import { useCustomRecipes } from '../context/CustomRecipesContext'
import { useFetch } from '../hooks/useFetch'
import { usePageTitle } from '../hooks/usePageTitle'
import { fetchRecipe } from '../api/mealdb'
import { splitInstructions } from '../utils/recipes'
import '../styles/details.css'

export default function RecipeDetailsPage() {
  const { id } = useParams()
  const { customRecipes } = useCustomRecipes()
  const customRecipe = customRecipes.find((item) => item.id === id)

  if (id.startsWith('my-')) {
    return customRecipe ? <RecipeView recipe={customRecipe} /> : <MissingRecipe />
  }
  return <RemoteRecipe id={id} />
}

function RemoteRecipe({ id }) {
  const loader = useCallback((signal) => fetchRecipe(id, signal), [id])
  const { data, loading, error, reload } = useFetch(loader)

  if (loading) return <Spinner />
  if (error) {
    return (
      <div className="container section">
        <ErrorState onRetry={reload} />
      </div>
    )
  }
  return data ? <RecipeView recipe={data} /> : <MissingRecipe />
}

function MissingRecipe() {
  const { t } = useLanguage()
  usePageTitle(t('details.notFoundTitle'))

  return (
    <div className="container section">
      <EmptyState title={t('details.notFoundTitle')} text={t('details.notFoundText')}>
        <Link to="/recipes" className="btn">
          {t('details.back')}
        </Link>
      </EmptyState>
    </div>
  )
}

function RecipeView({ recipe }) {
  const { t } = useLanguage()
  const navigate = useNavigate()
  const { favouriteIds, toggleFavourite } = useFavourites()
  const { removeRecipe } = useCustomRecipes()
  usePageTitle(recipe.title)

  const steps = splitInstructions(recipe.instructions)
  const hasLinks = Boolean(recipe.youtube || recipe.source)

  const handleDelete = () => {
    removeRecipe(recipe.id)
    navigate('/recipes')
  }

  return (
    <article className="section container details">
      <Link to="/recipes" className="back-link">
        {t('details.back')}
      </Link>

      <div className="details__top">
        <div className="details__media">
          {recipe.image ? (
            <img src={recipe.image} alt={recipe.title} width="600" height="450" />
          ) : (
            <div className="card__placeholder details__placeholder" role="img" aria-label={recipe.title}>
              🍽️
            </div>
          )}
        </div>

        <div className="details__info">
          <div className="details__title-row">
            <h1>{recipe.title}</h1>
            <FavouriteButton
              recipe={recipe}
              isFavourite={favouriteIds.has(recipe.id)}
              onToggle={toggleFavourite}
              className="fav-btn--large"
            />
          </div>
          <ul className="meta-list">
            {recipe.category && <li>{recipe.category}</li>}
            {recipe.area && <li>{recipe.area}</li>}
            {recipe.time && <li>{t('details.minutes', { count: recipe.time })}</li>}
          </ul>
          {recipe.tags.length > 0 && (
            <ul className="tag-list">
              {recipe.tags.map((tag) => (
                <li key={tag}>#{tag}</li>
              ))}
            </ul>
          )}
          {recipe.custom && (
            <button type="button" className="btn btn--danger" onClick={handleDelete}>
              {t('details.delete')}
            </button>
          )}
        </div>
      </div>

      <Tabs defaultValue="ingredients">
        <Tabs.List label={t('details.tabs')}>
          <Tabs.Tab value="ingredients">{t('details.ingredients')}</Tabs.Tab>
          <Tabs.Tab value="instructions">{t('details.instructions')}</Tabs.Tab>
          <Tabs.Tab value="links">{t('details.links')}</Tabs.Tab>
        </Tabs.List>

        <Tabs.Panel value="ingredients">
          <ul className="ingredients">
            {recipe.ingredients.map((item, index) => (
              <li key={`${item.name}-${index}`}>
                <span>{item.name}</span>
                {item.measure && <span className="muted">{item.measure}</span>}
              </li>
            ))}
          </ul>
        </Tabs.Panel>

        <Tabs.Panel value="instructions">
          <ol className="instructions">
            {steps.map((step, index) => (
              <li key={index}>{step}</li>
            ))}
          </ol>
        </Tabs.Panel>

        <Tabs.Panel value="links">
          {hasLinks ? (
            <ul className="link-list">
              {recipe.youtube && (
                <li>
                  <a href={recipe.youtube} target="_blank" rel="noreferrer">
                    {t('details.watch')}
                  </a>
                </li>
              )}
              {recipe.source && (
                <li>
                  <a href={recipe.source} target="_blank" rel="noreferrer">
                    {t('details.source')}
                  </a>
                </li>
              )}
            </ul>
          ) : (
            <p className="muted">{t('details.noLinks')}</p>
          )}
        </Tabs.Panel>
      </Tabs>
    </article>
  )
}
