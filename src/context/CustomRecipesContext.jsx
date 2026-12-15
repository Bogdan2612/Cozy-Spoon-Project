import { createContext, useCallback, useContext, useMemo } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'

const CustomRecipesContext = createContext(null)

/** Global state #4: recipes created by the user in the form (shared by the form, list and details pages). */
export function CustomRecipesProvider({ children }) {
  const [customRecipes, setCustomRecipes] = useLocalStorage('cs_custom_recipes', [])

  const addRecipe = useCallback((recipe) => setCustomRecipes((previous) => [recipe, ...previous]), [setCustomRecipes])
  const removeRecipe = useCallback(
    (id) => setCustomRecipes((previous) => previous.filter((recipe) => recipe.id !== id)),
    [setCustomRecipes],
  )

  const value = useMemo(() => ({ customRecipes, addRecipe, removeRecipe }), [customRecipes, addRecipe, removeRecipe])

  return <CustomRecipesContext.Provider value={value}>{children}</CustomRecipesContext.Provider>
}

export function useCustomRecipes() {
  const context = useContext(CustomRecipesContext)
  if (!context) throw new Error('useCustomRecipes must be used inside <CustomRecipesProvider>')
  return context
}
