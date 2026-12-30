import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import RecipeResultsSection from '../components/recipes/RecipeResultsSection.jsx'
import RecipeSearchSection from '../components/recipes/RecipeSearchSection.jsx'
import recipes from '../data/recipes'
import { getFilteredRecipes } from '../utils/recipeMatching.js'

const EMPTY_PREFERENCES = {
  ingredients: [],
  cuisines: [],
  mealType: '',
  dietaryPreferences: [],
}

function getInitialPreferences(locationState) {
  return locationState?.searchPreferences || locationState || EMPTY_PREFERENCES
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
