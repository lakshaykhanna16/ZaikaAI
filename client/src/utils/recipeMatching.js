import { normalizeText } from './strings.js'

function getMatchedIngredients(recipe, requestedIngredients) {
  const uniqueRequests = [
    ...new Set(requestedIngredients.map(normalizeText).filter(Boolean)),
  ]

  return uniqueRequests.filter((requestedIngredient) =>
    recipe.ingredients.some((ingredient) =>
      normalizeText(ingredient.name).includes(requestedIngredient)
    )
  )
}

function matchesCuisine(recipe, cuisines) {
  return (
    cuisines.length === 0 ||
    cuisines.some(
      (cuisine) =>
        normalizeText(cuisine) === normalizeText(recipe.cuisine)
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

  if (!query) return true

  const nameMatches = normalizeText(recipe.name).includes(query)

  const ingredientMatches = recipe.ingredients.some((ingredient) =>
    normalizeText(ingredient.name).includes(query)
  )

  return nameMatches || ingredientMatches
}

export function getFilteredRecipes(
  allRecipes,
  searchPreferences,
  searchQuery = ''
) {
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
    .filter((recipe) => {
      const hasIngredientMatch =
        preferences.ingredients.length === 0 ||
        recipe.matchedIngredients.length > 0

      return (
        hasIngredientMatch &&
        matchesCuisine(recipe, preferences.cuisines) &&
        matchesMealType(recipe, preferences.mealType) &&
        matchesDiet(recipe, preferences.dietaryPreferences) &&
        matchesSearch(recipe, searchQuery)
      )
    })
    .sort(
      (firstRecipe, secondRecipe) =>
        secondRecipe.matchedIngredients.length -
        firstRecipe.matchedIngredients.length
    )
}
