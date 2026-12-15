import { describe, expect, it } from 'vitest'
import { normalizeMeal } from '../../api/mealdb'
import { sortRecipes } from '../../utils/recipes'
import { validateRecipeForm } from '../../utils/validation'
import { rawPasta } from '../../test/fixtures'

describe('normalizeMeal', () => {
  it('converts a raw API meal into a clean object and skips empty ingredients', () => {
    const meal = normalizeMeal(rawPasta)
    expect(meal.id).toBe('100')
    expect(meal.title).toBe('Spicy Arrabiata Penne')
    expect(meal.tags).toEqual(['Pasta', 'Curry'])
    expect(meal.ingredients).toEqual([
      { name: 'penne rigate', measure: '1 pound' },
      { name: 'olive oil', measure: '1/4 cup' },
    ])
  })

})

describe('sortRecipes', () => {
  const list = [
    { title: 'Banana', category: 'Dessert' },
    { title: 'Apple', category: 'Dessert' },
    { title: 'Carrot', category: 'Side' },
  ]

  it('sorts by name without changing the original array', () => {
    const sorted = sortRecipes(list, 'nameAsc')
    expect(sorted.map((item) => item.title)).toEqual(['Apple', 'Banana', 'Carrot'])
    expect(list[0].title).toBe('Banana')
    expect(sortRecipes(list, 'nameDesc')[0].title).toBe('Carrot')
  })

})


describe('validateRecipeForm', () => {
  const valid = {
    title: 'Pancakes',
    category: 'Breakfast',
    time: '20',
    image: '',
    ingredients: 'flour\nmilk',
    instructions: 'Mix everything and fry on a hot pan until golden.',
  }


  it('accepts a correct form and returns an error key for every wrong field', () => {
    expect(validateRecipeForm(valid)).toEqual({})
    const errors = validateRecipeForm({ ...valid, title: 'ab', time: '0', image: 'nope', ingredients: 'one', instructions: 'short' })
    expect(Object.keys(errors).sort()).toEqual(['image', 'ingredients', 'instructions', 'time', 'title'])
  })
})
