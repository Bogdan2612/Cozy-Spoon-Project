import RecipeCard from './RecipeCard'
import '../styles/cards.css'

/** List of cards (semantic <ul>). */
export default function RecipeGrid({ recipes, favouriteIds, onToggleFavourite }) {
  return (
    <ul className="grid">
      {recipes.map((recipe) => (
        <li key={recipe.id}>
          <RecipeCard
            recipe={recipe}
            isFavourite={favouriteIds.has(recipe.id)}
            onToggleFavourite={onToggleFavourite}
          />
        </li>
      ))}
    </ul>
  )
}
