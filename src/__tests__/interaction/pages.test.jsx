import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import RecipesPage from '../../pages/RecipesPage'
import AddRecipePage from '../../pages/AddRecipePage'
import { installFetchMock } from '../../test/mockApi'
import { renderWithProviders } from '../../test/renderWithProviders'

describe('Recipes page', () => {
  beforeEach(() => installFetchMock())

  it('loads recipes, filters them by search text and by category', async () => {
    renderWithProviders(<RecipesPage />)
    expect(await screen.findByText('Chicken Handi')).toBeInTheDocument()
    expect(screen.getByText('Spicy Arrabiata Penne')).toBeInTheDocument()

    await userEvent.type(screen.getByLabelText('Search by name'), 'apple')
    await waitFor(() => expect(screen.queryByText('Chicken Handi')).not.toBeInTheDocument())
    expect(screen.getByText('Apple Frangipan Tart')).toBeInTheDocument()

    await userEvent.clear(screen.getByLabelText('Search by name'))
    await userEvent.click(await screen.findByRole('button', { name: 'Chicken' }))
    // the search text is cleared, but the debounced value updates after 400 ms, so wait for the result
    expect(await screen.findByText('Chicken Handi')).toBeInTheDocument()
    expect(screen.queryByText('Apple Frangipan Tart')).not.toBeInTheDocument()
  })

  it('adds a recipe to favourites and remembers it in localStorage', async () => {
    renderWithProviders(<RecipesPage />)
    const button = await screen.findByRole('button', { name: /add chicken handi to favourites/i })
    await userEvent.click(button)
    expect(screen.getByRole('button', { name: /remove chicken handi from favourites/i })).toHaveAttribute('aria-pressed', 'true')
    expect(JSON.parse(window.localStorage.getItem('cs_favourites'))[0].title).toBe('Chicken Handi')
  })


})


describe('Add recipe form', () => {
  it('keeps the submit button disabled until the form is valid, then shows the success state', async () => {
    renderWithProviders(<AddRecipePage />)
    const submit = screen.getByRole('button', { name: 'Save recipe' })
    expect(submit).toBeDisabled()

    await userEvent.type(screen.getByLabelText(/Recipe name/), 'ab')
    await userEvent.tab()
    expect(screen.getByText('The name must have at least 3 characters.')).toBeInTheDocument()

    await userEvent.type(screen.getByLabelText(/Recipe name/), 'c pancakes')
    await userEvent.selectOptions(screen.getByLabelText(/Category/), 'Breakfast')
    await userEvent.type(screen.getByLabelText(/Cooking time/), '20')
    await userEvent.type(screen.getByLabelText(/Ingredients/), 'flour{Enter}milk')
    await userEvent.type(screen.getByLabelText(/Instructions/), 'Mix everything and fry in a hot pan until golden.')

    expect(submit).toBeEnabled()
    await userEvent.click(submit)
    expect(await screen.findByText('Recipe saved!')).toBeInTheDocument()
    expect(JSON.parse(window.localStorage.getItem('cs_custom_recipes'))).toHaveLength(1)
  })
})
