import { useEffect, useState } from 'react'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import RecipeOverviewSection from '../components/recipes/RecipeOverivewSection.jsx'
import GuidedCookingMode from '../components/recipes/GuidedCookingMode.jsx'
import recipes from '../data/recipes'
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

  const [isCooking, setIsCooking] = useState(false)
  const [servings, setServings] = useState(recipe?.servings ?? 2)
  const [checkedIngredients, setCheckedIngredients] = useState([])
  const [completedSteps, setCompletedSteps] = useState([])
  const [activeStep, setActiveStep] = useState(0)

  useEffect(() => {
    setServings(recipe?.servings ?? 2)
    setIsCooking(false)
    setCheckedIngredients([])
    setCompletedSteps([])
    setActiveStep(0)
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
    setCheckedIngredients((previous) =>
      previous.includes(index)
        ? previous.filter((item) => item !== index)
        : [...previous, index]
    )
  }

  function completeStep() {
    setCompletedSteps((previous) =>
      previous.includes(activeStep) ? previous : [...previous, activeStep]
    )

    if (activeStep < recipe.instructions.length - 1) {
      setActiveStep((previous) => previous + 1)
    } else {
      setIsCooking(false)
    }
  }

  function goToPreviousStep() {
    setActiveStep((previous) => Math.max(previous - 1, 0))
  }

  return (
    <main className="min-h-screen bg-[#F5EBDD]">
      {isCooking ? (
        <GuidedCookingMode
          recipe={recipe}
          adjustedIngredients={adjustedIngredients}
          checkedIngredients={checkedIngredients}
          completedSteps={completedSteps}
          activeStep={activeStep}
          onToggleIngredient={toggleIngredient}
          onCompleteStep={completeStep}
          onPreviousStep={goToPreviousStep}
          onSelectStep={setActiveStep}
          onExit={() => setIsCooking(false)}
        />
      ) : (
        <RecipeOverviewSection
          recipe={recipe}
          adjustedIngredients={adjustedIngredients}
          servings={servings}
          onDecreaseServings={() =>
            setServings((previous) => Math.max(1, previous - 1))
          }
          onIncreaseServings={() =>
            setServings((previous) => previous + 1)
          }
          onStartCooking={() => setIsCooking(true)}
          onBack={goBackToRecipes}
        />
      )}
    </main>
  )
}

export default RecipeDetails
