// Data layer: everything that talks to the public REST API (TheMealDB, test key "1").
// Docs: https://www.themealdb.com/api.php

const BASE_URL = 'https://www.themealdb.com/api/json/v1/1'

// Used when the category request fails and in the "Add recipe" form.
export const FALLBACK_CATEGORIES = [
  'Beef',
  'Breakfast',
  'Chicken',
  'Dessert',
  'Goat',
  'Lamb',
  'Miscellaneous',
  'Pasta',
  'Pork',
  'Seafood',
  'Side',
  'Starter',
  'Vegan',
  'Vegetarian',
]

// With no search text and no category we load a few "first letters" so the list is never empty.
const SEED_LETTERS = ['a', 'b', 'c', 'm', 'p', 's']

async function request(path, signal) {
  const response = await fetch(`${BASE_URL}/${path}`, { signal })
  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`)
  }
  return response.json()
}

function toArray(meals) {
  return Array.isArray(meals) ? meals : []
}

/**
 * Converts a raw API meal (strMeal, strIngredient1..20 ...) into a small clean object.
 * `fallback` fills fields that the "filter" endpoint does not return (for example the category).
 */
export function normalizeMeal(raw, fallback = {}) {
  const ingredients = []
  for (let i = 1; i <= 20; i += 1) {
    const name = (raw[`strIngredient${i}`] ?? '').trim()
    if (name) {
      ingredients.push({ name, measure: (raw[`strMeasure${i}`] ?? '').trim() })
    }
  }

  return {
    id: String(raw.idMeal),
    title: raw.strMeal ?? '',
    image: raw.strMealThumb ?? '',
    category: raw.strCategory ?? fallback.category ?? '',
    area: raw.strArea ?? fallback.area ?? '',
    instructions: raw.strInstructions ?? '',
    ingredients,
    tags: raw.strTags ? raw.strTags.split(',').map((tag) => tag.trim()).filter(Boolean) : [],
    youtube: raw.strYoutube ?? '',
    source: raw.strSource ?? '',
  }
}

export async function fetchCategories(signal) {
  const data = await request('categories.php', signal)
  return toArray(data.categories).map((item) => ({
    id: item.idCategory,
    name: item.strCategory,
    image: item.strCategoryThumb,
  }))
}

/**
 * - search text           -> search by name (full recipes)
 * - category, no text     -> filter by category (short recipes)
 * - neither               -> a seed list so the page is not empty
 */
export async function searchRecipes({ query = '', category = 'all' } = {}, signal) {
  const text = query.trim()

  if (text) {
    const data = await request(`search.php?s=${encodeURIComponent(text)}`, signal)
    const recipes = toArray(data.meals).map((meal) => normalizeMeal(meal))
    return category === 'all' ? recipes : recipes.filter((recipe) => recipe.category === category)
  }

  if (category !== 'all') {
    const data = await request(`filter.php?c=${encodeURIComponent(category)}`, signal)
    return toArray(data.meals).map((meal) => normalizeMeal(meal, { category }))
  }

  const pages = await Promise.all(SEED_LETTERS.map((letter) => request(`search.php?f=${letter}`, signal)))
  const unique = new Map()
  pages.forEach((page) => {
    toArray(page.meals).forEach((meal) => unique.set(String(meal.idMeal), normalizeMeal(meal)))
  })
  return [...unique.values()]
}

export async function fetchRecipe(id, signal) {
  const data = await request(`lookup.php?i=${encodeURIComponent(id)}`, signal)
  const [meal] = toArray(data.meals)
  return meal ? normalizeMeal(meal) : null
}

export async function fetchRandomRecipe(signal) {
  const data = await request('random.php', signal)
  const [meal] = toArray(data.meals)
  return meal ? normalizeMeal(meal) : null
}
