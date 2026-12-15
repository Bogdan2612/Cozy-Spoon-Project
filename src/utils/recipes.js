// Pure helper functions for recipes (easy to unit-test).

export const SORT_OPTIONS = ['default', 'nameAsc', 'nameDesc', 'category']

/** Returns a new sorted array; the original list is never changed. */
export function sortRecipes(recipes, sortKey) {
  const list = [...recipes]
  switch (sortKey) {
    case 'nameAsc':
      return list.sort((a, b) => a.title.localeCompare(b.title))
    case 'nameDesc':
      return list.sort((a, b) => b.title.localeCompare(a.title))
    case 'category':
      return list.sort((a, b) => a.category.localeCompare(b.category) || a.title.localeCompare(b.title))
    default:
      return list
  }
}

/** Filters the user's own recipes with the same rules as the API search. */
export function filterCustomRecipes(recipes, { query = '', category = 'all' } = {}) {
  const text = query.trim().toLowerCase()
  return recipes.filter((recipe) => {
    const matchesText = !text || recipe.title.toLowerCase().includes(text)
    const matchesCategory = category === 'all' || recipe.category === category
    return matchesText && matchesCategory
  })
}

/** Splits instructions into steps and removes lines like "STEP 1" or "1." that the API adds. */
export function splitInstructions(text) {
  return text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line && !/^(step\s*)?\d+[.):]?$/i.test(line))
    .map((line) => line.replace(/^\d+[.)]\s+/, ''))
}

/** One item per non-empty line. */
export function parseLines(text) {
  return text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
}

/** Builds the object that is saved for a recipe created in the form. */
export function buildCustomRecipe(values, id = `my-${Date.now()}`) {
  return {
    id,
    title: values.title.trim(),
    category: values.category,
    area: 'Homemade',
    image: values.image.trim(),
    time: Number(values.time),
    ingredients: parseLines(values.ingredients).map((name) => ({ name, measure: '' })),
    instructions: values.instructions.trim(),
    tags: [],
    youtube: '',
    source: '',
    custom: true,
  }
}

/** Only these fields are stored for a favourite (a small "snapshot" of the recipe). */
export function toSnapshot(recipe) {
  const { id, title, image, category, area, custom = false } = recipe
  return { id, title, image, category, area, custom }
}
