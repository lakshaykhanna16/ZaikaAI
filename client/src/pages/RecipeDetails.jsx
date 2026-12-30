
import { useEffect, useState } from 'react'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import RecipeCookingSection from '../components/recipes/RecipeCookingSection.jsx'
import RecipeHeroSection from '../components/recipes/RecipeHeroSection.jsx'
import RecipeInformationSection from '../components/recipes/RecipeInformationSection.jsx'
import recipes from '../data/recipes'
import { toggleListItem } from '../utils/array.js'
import { scaleIngredientQuantity } from '../utils/quantity.js'

const EMPTY_PREFERENCES = {
  ingredients: [],
  cuisines: [],
  mealType: '',
  dietaryPreferences: [],
}

function RecipeDetails() {
  const { recipeId } = useParams()
  const location = useLocation()
  const navigate = useNavigate()
  const recipe = recipes.find((item) => item.id === recipeId)

  const [checkedIngredients, setCheckedIngredients] = useState([])
  const [completedSteps, setCompletedSteps] = useState([])
  const [activeStep, setActiveStep] = useState(0)
  const [servings, setServings] = useState(recipe?.servings ?? 2)

  useEffect(() => {
    setServings(recipe?.servings ?? 2)
  }, [recipeId])

  if (!recipe) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-[#F5EBDD] px-6 text-center">
        <h1 className="mb-4 font-display text-4xl text-[#442D1C]">
          Recipe not found
        </h1>

        <p className="mb-6 text-[#84592B]">
          Looks like this recipe isn't in our kitchen yet.
        </p>

        <button
          onClick={() => navigate('/recipes')}
          className="rounded-full bg-[#442D1C] px-6 py-3 text-[#F5EBDD] transition hover:bg-[#743014]"
        >
          Back to recipes
        </button>
      </main>
    )
  }

  const adjustedIngredients = recipe.ingredients.map((ingredient) => ({
    ...ingredient,
    quantity: scaleIngredientQuantity(
      ingredient.quantity,
      recipe.servings,
      servings
    ),
  }))

  function goBackToRecipes() {
    navigate('/recipes', {
      state: location.state || EMPTY_PREFERENCES,
    })
  }

  function toggleIngredient(index) {
    setCheckedIngredients((previous) => toggleListItem(previous, index))
  }

  function completeStep() {
    setCompletedSteps((previous) =>
      previous.includes(activeStep) ? previous : [...previous, activeStep]
    )

    setActiveStep((previous) =>
      Math.min(previous + 1, recipe.instructions.length - 1)
    )
  }

  function goToPreviousStep() {
    const previousStep = Math.max(activeStep - 1, 0)

    setActiveStep(previousStep)
    setCompletedSteps((previous) =>
      previous.filter((step) => step !== previousStep)
    )
  }

  function decreaseServings() {
    setServings((previous) => Math.max(1, previous - 1))
  }

  function increaseServings() {
    setServings((previous) => previous + 1)
  }

  return (
    <main className="min-h-screen bg-[#F5EBDD]">
      <RecipeHeroSection recipe={recipe} onBack={goBackToRecipes} />
      <RecipeInformationSection recipe={recipe} />

      <RecipeCookingSection
        recipe={recipe}
        adjustedIngredients={adjustedIngredients}
        servings={servings}
        onDecreaseServings={decreaseServings}
        onIncreaseServings={increaseServings}
        checkedIngredients={checkedIngredients}
        completedSteps={completedSteps}
        activeStep={activeStep}
        onToggleIngredient={toggleIngredient}
        onCompleteStep={completeStep}
        onPreviousStep={goToPreviousStep}
        onSelectStep={setActiveStep}
      />
    </main>
  )
}

export default RecipeDetails
