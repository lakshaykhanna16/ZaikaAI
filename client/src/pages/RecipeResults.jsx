import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import RecipeResultsSection from '../components/recipes/RecipeResultsSection.jsx'
import RecipeSearchSection from '../components/recipes/RecipeSearchSection.jsx'
import recipes from '../data/recipes'
import { normalizeText } from '../utils/strings.js'

const EMPTY_PREFERENCES = {
  ingredients: [],
  cuisines: [],
  mealType: '',
  dietaryPreferences: [],
}

function getInitialPreferences(locationState) {
  return locationState?.searchPreferences || locationState || EMPTY_PREFERENCES
}

function getMatchedIngredients(recipe, requestedIngredients) {
  return requestedIngredients.filter((requestedIngredient) =>
    recipeHasIngredient(recipe, requestedIngredient)
  )
}

function recipeHasIngredient(recipe, requestedIngredient) {
  const normalizedRequest = normalizeText(requestedIngredient)

  return recipe.ingredients.some((ingredient) =>
    normalizeText(ingredient.name).includes(normalizedRequest)
  )
}

function matchesIngredients(matchedIngredients, ingredients) {
  return ingredients.length === 0 || matchedIngredients.length > 0
}

function matchesCuisine(recipe, cuisines) {
  return (
    cuisines.length === 0 ||
    cuisines.some(
      (cuisine) => normalizeText(cuisine) === normalizeText(recipe.cuisine)
    )
  )
}

function matchesMealType(recipe, mealType) {
  return !mealType || recipe.mealTypes?.includes(mealType)
}

function matchesDiet(recipe, dietaryPreferences) {
  return (
    dietaryPreferences.length === 0 ||
    dietaryPreferences.every((diet) =>
      recipe.dietaryPreferences?.includes(diet)
    )
  )
}

function matchesSearch(recipe, searchQuery) {
  const query = normalizeText(searchQuery)

  if (!query) {
    return true
  }

  const nameMatches = normalizeText(recipe.name).includes(query)
  const ingredientMatches = recipe.ingredients.some((ingredient) =>
    normalizeText(ingredient.name).includes(query)
  )

  return nameMatches || ingredientMatches
}

function matchesRecipe(recipe, matchedIngredients, preferences, searchQuery) {
  return (
    matchesIngredients(matchedIngredients, preferences.ingredients) &&
    matchesCuisine(recipe, preferences.cuisines) &&
    matchesMealType(recipe, preferences.mealType) &&
    matchesDiet(recipe, preferences.dietaryPreferences) &&
    matchesSearch(recipe, searchQuery)
  )
}

function getFilteredRecipes(allRecipes, searchPreferences, searchQuery) {
  const preferences = {
    ingredients: searchPreferences.ingredients || [],
    cuisines: searchPreferences.cuisines || [],
    mealType: searchPreferences.mealType || '',
    dietaryPreferences: searchPreferences.dietaryPreferences || [],
  }

  return allRecipes
    .map((recipe) => ({
      ...recipe,
      matchedIngredients: getMatchedIngredients(
        recipe,
        preferences.ingredients
      ),
    }))
    .filter((recipe) =>
      matchesRecipe(
        recipe,
        recipe.matchedIngredients,
        preferences,
        searchQuery
      )
    )
    .sort(
      (firstRecipe, secondRecipe) =>
        secondRecipe.matchedIngredients.length -
        firstRecipe.matchedIngredients.length
    )
}

function RecipeResults() {
  const location = useLocation()
  const navigate = useNavigate()

  const [searchPreferences, setSearchPreferences] = useState(() =>
    getInitialPreferences(location.state)
  )
  const [searchQuery, setSearchQuery] = useState(
    () => location.state?.searchQuery || ''
  )

  const ingredients = searchPreferences.ingredients || []
  const cuisines = searchPreferences.cuisines || []
  const mealType = searchPreferences.mealType || ''
  const dietaryPreferences = searchPreferences.dietaryPreferences || []

  const filteredRecipes = getFilteredRecipes(
    recipes,
    searchPreferences,
    searchQuery
  )

  function clearFilters() {
    setSearchPreferences(EMPTY_PREFERENCES)
    setSearchQuery('')
  }

  return (
    <main className="min-h-screen bg-zaika-batter px-6 py-16">
      <div className="mx-auto max-w-7xl">
        <RecipeSearchSection
          ingredients={ingredients}
          cuisines={cuisines}
          mealType={mealType}
          dietaryPreferences={dietaryPreferences}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onModifySearch={() => navigate('/discover')}
        />

        <RecipeResultsSection
          recipes={filteredRecipes}
          ingredients={ingredients}
          searchPreferences={searchPreferences}
          searchQuery={searchQuery}
          onClearFilters={clearFilters}
        />
      </div>
    </main>
  )
}

export default RecipeResults
