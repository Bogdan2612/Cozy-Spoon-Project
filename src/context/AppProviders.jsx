import { ThemeProvider } from './ThemeContext'
import { LanguageProvider } from './LanguageContext'
import { FavouritesProvider } from './FavouritesContext'
import { CustomRecipesProvider } from './CustomRecipesContext'

/** All global state providers in one place (used by main.jsx and by the tests). */
export default function AppProviders({ children }) {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <FavouritesProvider>
          <CustomRecipesProvider>{children}</CustomRecipesProvider>
        </FavouritesProvider>
      </LanguageProvider>
    </ThemeProvider>
  )
}
