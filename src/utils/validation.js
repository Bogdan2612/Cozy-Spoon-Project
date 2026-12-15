import { parseLines } from './recipes'

export function isValidHttpUrl(value) {
  try {
    const url = new URL(value)
    return url.protocol === 'http:' || url.protocol === 'https:'
  } catch {
    return false
  }
}

/**
 * Validates the "Add recipe" form.
 * Returns an object {fieldName: translationKey}; an empty object means the form is valid.
 */
export function validateRecipeForm(values) {
  const errors = {}
  const title = values.title.trim()

  if (!title) errors.title = 'error.nameRequired'
  else if (title.length < 3) errors.title = 'error.nameShort'
  else if (title.length > 60) errors.title = 'error.nameLong'

  if (!values.category) errors.category = 'error.categoryRequired'

  const time = Number(values.time)
  if (values.time === '' || !Number.isInteger(time) || time < 1 || time > 600) {
    errors.time = 'error.timeInvalid'
  }

  const image = values.image.trim()
  if (image && !isValidHttpUrl(image)) errors.image = 'error.imageInvalid'

  if (parseLines(values.ingredients).length < 2) errors.ingredients = 'error.ingredientsRequired'

  if (values.instructions.trim().length < 30) errors.instructions = 'error.instructionsShort'

  return errors
}
