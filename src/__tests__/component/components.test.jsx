import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import RecipeCard from '../../components/RecipeCard'
import CategoryFilter from '../../components/CategoryFilter'
import Tabs from '../../components/Tabs'
import { renderWithProviders } from '../../test/renderWithProviders'

const recipe = { id: '100', title: 'Spicy Penne', image: 'penne.jpg', category: 'Pasta', area: 'Italian' }

describe('RecipeCard', () => {
  it('shows title, category, image alt text and a link to the details page', () => {
    renderWithProviders(<RecipeCard recipe={recipe} isFavourite={false} onToggleFavourite={() => {}} />)
    expect(screen.getByRole('link', { name: 'Spicy Penne' })).toHaveAttribute('href', '/recipes/100')
    expect(screen.getByAltText('Spicy Penne')).toBeInTheDocument()
    expect(screen.getByText('Pasta')).toBeInTheDocument()
  })

})

describe('CategoryFilter', () => {
  it('marks the selected category and reports clicks', async () => {
    const onSelect = vi.fn()
    renderWithProviders(<CategoryFilter categories={['Pasta', 'Dessert']} selected="Pasta" onSelect={onSelect} />)
    expect(screen.getByRole('button', { name: 'Pasta' })).toHaveAttribute('aria-pressed', 'true')
    await userEvent.click(screen.getByRole('button', { name: 'Dessert' }))
    expect(onSelect).toHaveBeenCalledWith('Dessert')
  })
})

describe('Tabs (compound component)', () => {
  const renderTabs = () =>
    render(
      <Tabs defaultValue="one">
        <Tabs.List label="Sections">
          <Tabs.Tab value="one">One</Tabs.Tab>
          <Tabs.Tab value="two">Two</Tabs.Tab>
        </Tabs.List>
        <Tabs.Panel value="one">First panel</Tabs.Panel>
        <Tabs.Panel value="two">Second panel</Tabs.Panel>
      </Tabs>,
    )

  it('shows only the selected panel when a tab is clicked', async () => {
    renderTabs()
    expect(screen.getByText('First panel')).toBeVisible()
    expect(screen.getByText('Second panel')).not.toBeVisible()
    await userEvent.click(screen.getByRole('tab', { name: 'Two' }))
    expect(screen.getByText('Second panel')).toBeVisible()
  })

})
