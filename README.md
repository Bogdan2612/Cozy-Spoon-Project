# Cozy Spoon - recipe finder

Final project for **SFT6311 Front-end Development**. A React single-page app where you can search recipes from all over the world, filter them by category, sort them, save favourites and add your own recipes. The design (warm palette, light/dark theme) is based on the earlier "Brew & Bean" coffee-shop project.

**Live demo:** _add the Netlify / Vercel / GitHub Pages link here_

## Screenshots
_Add 3-4 screenshots here (home, recipes, details, form; desktop and mobile)._

## Setup and run
Requirements: Node.js 18+.

```bash
npm install
npm start          # development server, http://localhost:5173
npm test           # 10 automated tests (Vitest + React Testing Library)
npm run lint       # ESLint
npm run build      # production build into dist/
```

## Routes
| Path | Page |
|---|---|
| `/` | Home: search, random recipe, category tiles |
| `/recipes` | Recipe list: search, category filter, sorting, favourites |
| `/recipes/:id` | Recipe details (ingredients / instructions / links tabs) |
| `/favourites` | Saved recipes |
| `/add` | Form to add your own recipe |
| `*` | 404 page |

## Libraries and API
- React 18, Vite 5, React Router 6, plain CSS (CSS variables)
- Vitest, React Testing Library, user-event, jsdom
- ESLint 9 (react, react-hooks, jsx-a11y)
- Data: [TheMealDB](https://www.themealdb.com/api.php) public REST API (free test key `1`, no secrets in the repository)

## Requirements -> where they are implemented
| Req. | Where |
|---|---|
| F1 reusable components (16) | `src/components/` (Header, Footer, ThemeToggle, LanguageSwitcher, SearchBar, CategoryFilter, SortSelect, RecipeCard, RecipeGrid, FavouriteButton, Spinner, ErrorState, EmptyState, Tabs, FormField, Layout) |
| F2 useState: search, filter, sort, favourites | `pages/RecipesPage.jsx`, `context/FavouritesContext.jsx` |
| F3 useEffect (loading, cleanup) | `hooks/useFetch.js` (AbortController), `hooks/useDebounce.js` (clearTimeout), `hooks/useLocalStorage.js` |
| F4 Context API | `context/` - theme, language (en/ru), favourites, own recipes |
| F5 Router, 5+ routes, 404, nav | `App.jsx`, `components/Header.jsx` |
| F6 controlled form + validation | `pages/AddRecipePage.jsx`, `utils/validation.js`, `components/FormField.jsx` |
| F7 REST API with loading/error/empty | `api/mealdb.js`, `Spinner`, `ErrorState`, `EmptyState` |
| F8 custom hook in 2+ places | `useFetch` (Home x2, Recipes x2, Details), `useLocalStorage` (4 contexts), `useDebounce`, `usePageTitle` |
| F9 performance | `React.memo` on `RecipeCard` + `useCallback` toggle, `useMemo` for filtered/sorted list, `React.lazy` routes, debounced search, lazy images |
| F10 advanced pattern | Compound components: `components/Tabs.jsx` |
| F11 responsive | `src/styles/*.css` (360 / 768 / 1280 px, no horizontal scroll) |
| F12 accessibility | skip link, landmarks, labels, `aria-pressed`, `role=status/alert`, focus management, visible focus, keyboard tabs |

## Tests
`npm test` runs 10 tests in `src/__tests__/`: 4 unit (normalizeMeal, sortRecipes, form validation, useDebounce), 3 component (RecipeCard, CategoryFilter, Tabs) and 3 user-interaction (search + category filter, favourites, add-recipe form).

## Team work
| Student | Responsibilities |
|---|---|
| Student A (name) | _fill in_ |
| Student B (name) | _fill in_ |

## Acknowledgements
Recipe data and images: TheMealDB. Fonts: Google Fonts (Inter, Playfair Display). The project structure and parts of the code were prepared with AI assistance (Claude) and reviewed and understood by the authors.
