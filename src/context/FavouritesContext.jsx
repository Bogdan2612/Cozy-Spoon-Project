import { createContext, useCallback, useContext, useMemo } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { toSnapshot } from '../utils/recipes'

const FavouritesContext = createContext(null)

/**
 * Global state #3: favourite recipes. Shared by the list, the details page,
 * the favourites page and the badge in the header.
 */
export function FavouritesProvider({ children }) {
  const [favourites, setFavourites] = useLocalStorage('cs_favourites', [])

  // Stable function (never changes), so memoised cards are not re-rendered needlessly.
  const toggleFavourite = useCallback(
    (recipe) =>
      setFavourites((previous) =>
        previous.some((item) => item.id === recipe.id)
          ? previous.filter((item) => item.id !== recipe.id)
          : [...previous, toSnapshot(recipe)],
      ),
    [setFavourites],
  )

  const clearFavourites = useCallback(() => setFavourites([]), [setFavourites])
  const favouriteIds = useMemo(() => new Set(favourites.map((item) => item.id)), [favourites])

  const value = useMemo(
    () => ({ favourites, favouriteIds, toggleFavourite, clearFavourites }),
    [favourites, favouriteIds, toggleFavourite, clearFavourites],
  )

  return <FavouritesContext.Provider value={value}>{children}</FavouritesContext.Provider>
}

export function useFavourites() {
  const context = useContext(FavouritesContext)
  if (!context) throw new Error('useFavourites must be used inside <FavouritesProvider>')
  return context
}
