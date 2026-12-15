import { render } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import AppProviders from '../context/AppProviders'

/** Renders a component with the router and all global contexts, like in the real app. */
export function renderWithProviders(ui, { route = '/' } = {}) {
  return render(
    <AppProviders>
      <MemoryRouter initialEntries={[route]} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>{ui}</MemoryRouter>
    </AppProviders>,
  )
}
