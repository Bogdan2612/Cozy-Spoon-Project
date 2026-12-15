import { lazy } from 'react'
import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'

// Code splitting: every page is downloaded only when the user opens it (performance optimisation).
const HomePage = lazy(() => import('./pages/HomePage'))
const RecipesPage = lazy(() => import('./pages/RecipesPage'))
const RecipeDetailsPage = lazy(() => import('./pages/RecipeDetailsPage'))
const FavouritesPage = lazy(() => import('./pages/FavouritesPage'))
const AddRecipePage = lazy(() => import('./pages/AddRecipePage'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'))

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="recipes" element={<RecipesPage />} />
        <Route path="recipes/:id" element={<RecipeDetailsPage />} />
        <Route path="favourites" element={<FavouritesPage />} />
        <Route path="add" element={<AddRecipePage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
