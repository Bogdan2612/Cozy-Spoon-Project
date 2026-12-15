import { vi } from 'vitest'
import { allMeals, categoriesResponse, rawChicken, rawPasta } from './fixtures'

const json = (body, ok = true) =>
  Promise.resolve({ ok, status: ok ? 200 : 500, json: () => Promise.resolve(body) })

/** Replaces global fetch with a fake that answers from the fixtures by URL. */
export function installFetchMock({ fail = false } = {}) {
  const mock = vi.fn((url) => {
    if (fail) return json({}, false)
    const address = String(url)
    if (address.includes('categories.php')) return json(categoriesResponse)
    if (address.includes('random.php')) return json({ meals: [rawPasta] })
    if (address.includes('lookup.php')) {
      const id = new URL(address).searchParams.get('i')
      return json({ meals: allMeals.filter((meal) => meal.idMeal === id) })
    }
    if (address.includes('filter.php')) {
      const category = new URL(address).searchParams.get('c')
      return json({ meals: allMeals.filter((meal) => meal.strCategory === category) })
    }
    if (address.includes('search.php?s=')) {
      const text = decodeURIComponent(address.split('s=')[1]).toLowerCase()
      const meals = allMeals.filter((meal) => meal.strMeal.toLowerCase().includes(text))
      return json({ meals: meals.length ? meals : null })
    }
    if (address.includes('search.php?f=a')) return json({ meals: allMeals })
    return json({ meals: [rawChicken].slice(0, 0) })
  })
  vi.stubGlobal('fetch', mock)
  return mock
}
