import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const cuisines = [
  'Indian',
  'Italian',
  'Chinese',
  'Mexican',
  'Thai',
  'Japanese',
  'Mediterranean',
]

const mealTypes = [
  'Breakfast',
  'Lunch',
  'Dinner',
  'Snacks',
  'Dessert',
]

const dietaryOptions = [
  'Vegetarian',
  'Non-Vegetarian',
  'Eggetarian',
  'Vegan',
  'Gluten-Free',
]

function IngredientSearch() {
  const navigate = useNavigate()

  const [ingredientInput, setIngredientInput] = useState('')
  const [ingredients, setIngredients] = useState([])
  const [selectedCuisines, setSelectedCuisines] = useState([])
  const [selectedMeal, setSelectedMeal] = useState('')
  const [selectedDiets, setSelectedDiets] = useState([])

  function addIngredient() {
    const newIngredient = ingredientInput.trim()

    if (!newIngredient) return

    const alreadyExists = ingredients.some(
      (ingredient) =>
        ingredient.toLowerCase() === newIngredient.toLowerCase()
    )

    if (alreadyExists) return

    setIngredients([...ingredients, newIngredient])
    setIngredientInput('')
  }

  function removeIngredient(ingredientToRemove) {
    setIngredients(
      ingredients.filter(
        (ingredient) => ingredient !== ingredientToRemove
      )
    )
  }

  function toggleSelection(value, currentSelections, setSelections) {
    if (currentSelections.includes(value)) {
      setSelections(
        currentSelections.filter((item) => item !== value)
      )
    } else {
      setSelections([...currentSelections, value])
    }
  }

  function discoverRecipes() {
    if (ingredients.length === 0) {
      alert('Please add at least one ingredient first!')
      return
    }

    const searchPreferences = {
      ingredients,
      cuisines: selectedCuisines,
      mealType: selectedMeal,
      dietaryPreferences: selectedDiets,
    }

    navigate('/recipes', {
      state: searchPreferences,
    })
  }

  return (
    <section className="bg-zaika-batter px-6 py-20">
      <div className="mx-auto max-w-4xl">

        {/* Recipe Finder Panel */}
        <div className="rounded-3xl border border-zaika-caramel/20 bg-white/50 p-6 shadow-sm sm:p-10">

          {/* Ingredients */}
          <div>
            <h2 className="font-display text-2xl text-zaika-cocoa">
              01. What's in your kitchen?
            </h2>

            <p className="mt-2 text-sm text-zaika-cocoa/70">
              Add the ingredients you have available.
            </p>

            <div className="mt-6 flex gap-3">
              <input
                type="text"
                value={ingredientInput}
                onChange={(event) => setIngredientInput(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter') addIngredient()
                }}
                placeholder="e.g. Paneer, tomatoes, onions..."
                className="min-w-0 flex-1 rounded-full border border-zaika-caramel/30 bg-zaika-batter px-5 py-3 text-sm text-zaika-cocoa outline-none transition focus:border-zaika-wine"
              />

              <button
                type="button"
                onClick={addIngredient}
                className="rounded-full bg-zaika-wine px-6 py-3 text-sm text-zaika-batter transition hover:bg-zaika-cocoa"
              >
                Add
              </button>
            </div>

            {ingredients.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-2">
                {ingredients.map((ingredient) => (
                  <span
                    key={ingredient}
                    className="flex items-center gap-2 rounded-full bg-zaika-batter px-4 py-2 text-sm text-zaika-cocoa"
                  >
                    {ingredient}

                    <button
                      type="button"
                      onClick={() => removeIngredient(ingredient)}
                      aria-label={`Remove ${ingredient}`}
                      className="font-semibold text-zaika-wine"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="my-10 border-t border-zaika-caramel/20" />

          {/* Cuisine */}
          <div>
            <h2 className="font-display text-2xl text-zaika-cocoa">
              02. Choose your cuisine
            </h2>

            <p className="mt-2 text-sm text-zaika-cocoa/70">
              What flavours are you in the mood for?
            </p>

            <div className="mt-5 flex flex-wrap gap-3">
              {cuisines.map((cuisine) => (
                <button
                  key={cuisine}
                  type="button"
                  onClick={() =>
                    toggleSelection(
                      cuisine,
                      selectedCuisines,
                      setSelectedCuisines
                    )
                  }
                  className={`rounded-full border px-5 py-2.5 text-sm transition ${
                    selectedCuisines.includes(cuisine)
                      ? 'border-zaika-wine bg-zaika-wine text-zaika-batter'
                      : 'border-zaika-caramel/30 bg-white text-zaika-cocoa hover:border-zaika-wine'
                  }`}
                >
                  {cuisine}
                </button>
              ))}
            </div>
          </div>

          <div className="my-10 border-t border-zaika-caramel/20" />

          {/* Meal Type */}
          <div>
            <h2 className="font-display text-2xl text-zaika-cocoa">
              03. What are you craving?
            </h2>

            <p className="mt-2 text-sm text-zaika-cocoa/70">
              Pick the type of meal you want to prepare.
            </p>

            <div className="mt-5 flex flex-wrap gap-3">
              {mealTypes.map((meal) => (
                <button
                  key={meal}
                  type="button"
                  onClick={() => setSelectedMeal(meal)}
                  className={`rounded-full border px-5 py-2.5 text-sm transition ${
                    selectedMeal === meal
                      ? 'border-zaika-wine bg-zaika-wine text-zaika-batter'
                      : 'border-zaika-caramel/30 bg-white text-zaika-cocoa hover:border-zaika-wine'
                  }`}
                >
                  {meal}
                </button>
              ))}
            </div>
          </div>

          <div className="my-10 border-t border-zaika-caramel/20" />

          {/* Dietary Preferences */}
          <div>
            <h2 className="font-display text-2xl text-zaika-cocoa">
              04. Any dietary preferences?
            </h2>

            <p className="mt-2 text-sm text-zaika-cocoa/70">
              We'll keep your preferences in mind.
            </p>

            <div className="mt-5 flex flex-wrap gap-3">
              {dietaryOptions.map((diet) => (
                <button
                  key={diet}
                  type="button"
                  onClick={() =>
                    toggleSelection(
                      diet,
                      selectedDiets,
                      setSelectedDiets
                    )
                  }
                  className={`rounded-full border px-5 py-2.5 text-sm transition ${
                    selectedDiets.includes(diet)
                      ? 'border-zaika-wine bg-zaika-wine text-zaika-batter'
                      : 'border-zaika-caramel/30 bg-white text-zaika-cocoa hover:border-zaika-wine'
                  }`}
                >
                  {diet}
                </button>
              ))}
            </div>
          </div>

          {/* Discover Button */}
          <div className="mt-12 border-t border-zaika-caramel/20 pt-8 text-center">
            <button
              type="button"
              onClick={discoverRecipes}
              className="rounded-full bg-zaika-wine px-10 py-4 font-medium text-zaika-batter transition hover:bg-zaika-cocoa"
            >
              Discover Recipes →
            </button>

            <p className="mt-3 text-xs text-zaika-cocoa/60">
              A little inspiration, made around your ingredients.
            </p>
          </div>

        </div>
      </div>
    </section>
  )
}

export default IngredientSearch