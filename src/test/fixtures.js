// Small copies of TheMealDB responses used by the tests.
export const rawPasta = {
  idMeal: '100',
  strMeal: 'Spicy Arrabiata Penne',
  strCategory: 'Pasta',
  strArea: 'Italian',
  strInstructions: 'STEP 1\nBoil the penne.\r\n2. Add the sauce and stir well.\n',
  strMealThumb: 'https://example.com/penne.jpg',
  strTags: 'Pasta, Curry',
  strYoutube: 'https://youtube.com/watch?v=1',
  strSource: '',
  strIngredient1: 'penne rigate',
  strMeasure1: '1 pound',
  strIngredient2: 'olive oil',
  strMeasure2: '1/4 cup',
  strIngredient3: '',
  strMeasure3: ' ',
  strIngredient4: null,
}

export const rawChicken = {
  idMeal: '200',
  strMeal: 'Chicken Handi',
  strCategory: 'Chicken',
  strArea: 'Indian',
  strInstructions: 'Cook the chicken.',
  strMealThumb: 'https://example.com/chicken.jpg',
  strTags: null,
  strYoutube: '',
  strSource: '',
  strIngredient1: 'chicken',
  strMeasure1: '1 kg',
}

export const rawApple = {
  idMeal: '300',
  strMeal: 'Apple Frangipan Tart',
  strCategory: 'Dessert',
  strArea: 'British',
  strInstructions: 'Bake the tart.',
  strMealThumb: 'https://example.com/apple.jpg',
}

export const allMeals = [rawPasta, rawChicken, rawApple]

export const categoriesResponse = {
  categories: [
    { idCategory: '1', strCategory: 'Pasta', strCategoryThumb: 'p.png' },
    { idCategory: '2', strCategory: 'Chicken', strCategoryThumb: 'c.png' },
    { idCategory: '3', strCategory: 'Dessert', strCategoryThumb: 'd.png' },
  ],
}
