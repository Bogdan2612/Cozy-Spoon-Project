import { useState } from 'react'
import { Link } from 'react-router-dom'
import FormField from '../components/FormField'
import { useLanguage } from '../context/LanguageContext'
import { useCustomRecipes } from '../context/CustomRecipesContext'
import { usePageTitle } from '../hooks/usePageTitle'
import { FALLBACK_CATEGORIES } from '../api/mealdb'
import { buildCustomRecipe } from '../utils/recipes'
import { validateRecipeForm } from '../utils/validation'
import '../styles/forms.css'

const EMPTY_FORM = { title: '', category: '', time: '', image: '', ingredients: '', instructions: '' }

export default function AddRecipePage() {
  const { t } = useLanguage()
  const { addRecipe } = useCustomRecipes()
  usePageTitle(t('nav.add'))

  // Controlled form: React state is the single source of truth for every input.
  const [values, setValues] = useState(EMPTY_FORM)
  const [touched, setTouched] = useState({})
  const [savedRecipe, setSavedRecipe] = useState(null)

  const errors = validateRecipeForm(values)
  const isValid = Object.keys(errors).length === 0

  const handleChange = (event) => {
    const { name, value } = event.target
    setValues((previous) => ({ ...previous, [name]: value }))
  }

  // An error is shown only after the user has left the field (onBlur).
  const handleBlur = (event) => {
    const { name } = event.target
    setTouched((previous) => ({ ...previous, [name]: true }))
  }

  const errorFor = (name) => (touched[name] && errors[name] ? t(errors[name]) : undefined)

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!isValid) return
    const recipe = buildCustomRecipe(values)
    addRecipe(recipe)
    setSavedRecipe(recipe)
    setValues(EMPTY_FORM)
    setTouched({})
  }

  if (savedRecipe) {
    return (
      <section className="section container form-page">
        <div className="state state--success" role="status">
          <p className="state__icon" aria-hidden="true">
            ✅
          </p>
          <h1 className="state__title">{t('form.successTitle')}</h1>
          <p>{t('form.successText', { title: savedRecipe.title })}</p>
          <div className="state__actions">
            <Link to={`/recipes/${savedRecipe.id}`} className="btn">
              {t('form.successView')}
            </Link>
            <button type="button" className="btn btn--outline" onClick={() => setSavedRecipe(null)}>
              {t('form.successAnother')}
            </button>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="section container form-page">
      <header className="page-head">
        <h1>{t('form.title')}</h1>
        <p className="muted">{t('form.subtitle')}</p>
      </header>

      <form className="form" onSubmit={handleSubmit} noValidate>
        <FormField
          id="title"
          name="title"
          label={t('form.name')}
          required
          value={values.title}
          placeholder={t('form.namePlaceholder')}
          error={errorFor('title')}
          onChange={handleChange}
          onBlur={handleBlur}
        />

        <div className="form__row">
          <FormField
            id="category"
            name="category"
            as="select"
            label={t('form.category')}
            required
            value={values.category}
            error={errorFor('category')}
            onChange={handleChange}
            onBlur={handleBlur}
          >
            <option value="">{t('form.categoryPlaceholder')}</option>
            {FALLBACK_CATEGORIES.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </FormField>

          <FormField
            id="time"
            name="time"
            type="number"
            inputMode="numeric"
            min="1"
            max="600"
            label={t('form.time')}
            required
            value={values.time}
            error={errorFor('time')}
            onChange={handleChange}
            onBlur={handleBlur}
          />
        </div>

        <FormField
          id="image"
          name="image"
          type="url"
          label={t('form.image')}
          hint={t('form.imageHint')}
          value={values.image}
          placeholder="https://"
          error={errorFor('image')}
          onChange={handleChange}
          onBlur={handleBlur}
        />

        <FormField
          id="ingredients"
          name="ingredients"
          as="textarea"
          rows="5"
          label={t('form.ingredients')}
          hint={t('form.ingredientsHint')}
          required
          value={values.ingredients}
          error={errorFor('ingredients')}
          onChange={handleChange}
          onBlur={handleBlur}
        />

        <FormField
          id="instructions"
          name="instructions"
          as="textarea"
          rows="6"
          label={t('form.instructions')}
          required
          value={values.instructions}
          error={errorFor('instructions')}
          onChange={handleChange}
          onBlur={handleBlur}
        />

        <div className="form__actions">
          <button type="submit" className="btn" disabled={!isValid} aria-describedby="submit-hint">
            {t('form.submit')}
          </button>
          {!isValid && (
            <p id="submit-hint" className="field__hint">
              {t('form.invalidHint')}
            </p>
          )}
        </div>
      </form>
    </section>
  )
}
