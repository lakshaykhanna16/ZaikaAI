import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import recipes from '../../data/recipes.js'
import { getFilteredRecipes } from '../../utils/recipeMatching.js'
import { normalizeText } from '../../utils/strings.js'

const cuisines = [
  'Indian',
  'Italian',
  'Chinese',
  'Mexican',
  'Thai',
  'Japanese',
  'Mediterranean',
]

const mealTypes = ['Breakfast', 'Lunch', 'Dinner', 'Snacks', 'Dessert']

const dietaryOptions = [
  'Vegetarian',
  'Vegan',
  'Gluten-Free',
]

function FilterGroup({ title, options, selected, onToggle }) {
  return (
    <details className="group border-b border-[#84592B]/15 py-4">
      <summary className="flex cursor-pointer list-none items-center justify-between text-sm text-[#442D1C]">
        <span>{title}</span>
        <span className="text-lg transition group-open:rotate-45">+</span>
      </summary>

      <div className="mt-4 flex flex-wrap gap-2">
        {options.map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => onToggle(option)}
            className={`rounded-full border px-3 py-2 text-xs transition ${
              selected.includes(option)
                ? 'border-[#743014] bg-[#743014] text-[#F5EBDD]'
                : 'border-[#84592B]/30 text-[#442D1C] hover:border-[#743014]'
            }`}
          >
            {option}
          </button>
        ))}
      </div>
    </details>
  )
}

function DiscoverRecipes() {
  const [ingredientInput, setIngredientInput] = useState('')
  const [ingredients, setIngredients] = useState([])
  const [showAllIngredients, setShowAllIngredients] = useState(false)

  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCuisines, setSelectedCuisines] = useState([])
  const [selectedMealTypes, setSelectedMealTypes] = useState([])
  const [selectedDiets, setSelectedDiets] = useState([])

  const allIngredients = useMemo(() => {
    return [
      ...new Set(
        recipes.flatMap((recipe) =>
          recipe.ingredients.map((ingredient) => ingredient.name)
        )
      ),
    ].sort()
  }, [])

  const ingredientSuggestions = allIngredients.filter((ingredient) => {
    const query = normalizeText(ingredientInput)

    return (
      query &&
      normalizeText(ingredient).includes(query) &&
      !ingredients.some(
        (selected) => normalizeText(selected) === normalizeText(ingredient)
      )
    )
  })

  const visibleIngredients = showAllIngredients
    ? allIngredients
    : allIngredients.slice(0, 10)

  function addIngredient(ingredient) {
    const newIngredient = ingredient.trim()

    if (!newIngredient) return

    const alreadySelected = ingredients.some(
      (item) => normalizeText(item) === normalizeText(newIngredient)
    )

    if (alreadySelected) return

    setIngredients((previous) => [...previous, newIngredient])
    setIngredientInput('')
  }

  function removeIngredient(ingredientToRemove) {
    setIngredients((previous) =>
      previous.filter((item) => item !== ingredientToRemove)
    )
  }

  function toggleFilter(value, setter) {
    setter((previous) =>
      previous.includes(value)
        ? previous.filter((item) => item !== value)
        : [...previous, value]
    )
  }

  function clearFilters() {
    setIngredients([])
    setIngredientInput('')
    setSearchQuery('')
    setSelectedCuisines([])
    setSelectedMealTypes([])
    setSelectedDiets([])
  }

  const searchPreferences = {
    ingredients,
    cuisines: selectedCuisines,
    mealType: '',
    dietaryPreferences: selectedDiets,
  }

  const filteredRecipes = getFilteredRecipes(
    recipes,
    searchPreferences,
    searchQuery
  ).filter((recipe) => {
    const matchesMeal =
      selectedMealTypes.length === 0 ||
      selectedMealTypes.some((meal) => recipe.mealTypes?.includes(meal))

    return matchesMeal
  })

  return (
    <div className="mx-auto max-w-[1440px] px-5 pb-20 pt-32 sm:px-8 lg:px-12">

      {/* Page heading */}
      <header className="mb-14">
        <p className="text-xs uppercase tracking-[0.25em] text-[#84592B]">
          A little inspiration for your kitchen
        </p>

        <h1 className="mt-4 font-display text-5xl text-[#442D1C] md:text-6xl">
          Recipes
        </h1>
      </header>

      {/* Ingredient selection */}
      <section className="mb-12 border-y border-[#442D1C]/25 py-7">

        <div className="flex flex-col gap-5 lg:flex-row lg:items-start">

          <h2 className="min-w-[150px] font-display text-xl text-[#442D1C]">
            What's in your
            <br />
            kitchen?
          </h2>

          <div className="min-w-0 flex-1">

            {/* Selected ingredients */}
            <div className="flex flex-wrap items-center gap-2">

              {ingredients.map((ingredient) => (
                <button
                  key={ingredient}
                  type="button"
                  onClick={() => removeIngredient(ingredient)}
                  className="rounded-full bg-[#C96856] px-4 py-2 text-xs text-white transition hover:bg-[#743014]"
                >
                  {ingredient} ×
                </button>
              ))}

              {visibleIngredients
                .filter(
                  (ingredient) =>
                    !ingredients.some(
                      (selected) =>
                        normalizeText(selected) === normalizeText(ingredient)
                    )
                )
                .map((ingredient) => (
                  <button
                    key={ingredient}
                    type="button"
                    onClick={() => addIngredient(ingredient)}
                    className="rounded-full bg-white/60 px-4 py-2 text-xs text-[#442D1C] transition hover:bg-[#E8D1A7]"
                  >
                    {ingredient}
                  </button>
                ))}

              <button
                type="button"
                onClick={() => setShowAllIngredients((previous) => !previous)}
                className="rounded-full bg-white/70 px-4 py-2 text-xs text-[#743014] transition hover:bg-[#E8D1A7]"
              >
                {showAllIngredients ? 'Show less −' : '+ Show more'}
              </button>

            </div>

            {/* Ingredient search */}
            <div className="relative mt-5 max-w-lg">

              <input
                type="text"
                value={ingredientInput}
                onChange={(event) => setIngredientInput(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter') {
                    event.preventDefault()

                    if (ingredientSuggestions.length > 0) {
                      addIngredient(ingredientSuggestions[0])
                    } else {
                      addIngredient(ingredientInput)
                    }
                  }
                }}
                placeholder="Add an ingredient..."
                className="w-full border-b border-[#84592B]/40 bg-transparent px-2 py-3 text-sm text-[#442D1C] outline-none placeholder:text-[#84592B]/60 focus:border-[#743014]"
              />

              {ingredientInput.trim() && (
                <div className="absolute left-0 right-0 top-full z-20 mt-2 overflow-hidden rounded-xl border border-[#84592B]/20 bg-[#FFFDF8] shadow-lg">

                  {ingredientSuggestions.length > 0 ? (
                    ingredientSuggestions.slice(0, 6).map((ingredient) => (
                      <button
                        key={ingredient}
                        type="button"
                        onClick={() => addIngredient(ingredient)}
                        className="block w-full px-4 py-3 text-left text-sm text-[#442D1C] transition hover:bg-[#E8D1A7]/50"
                      >
                        + {ingredient}
                      </button>
                    ))
                  ) : (
                    <button
                      type="button"
                      onClick={() => addIngredient(ingredientInput)}
                      className="block w-full px-4 py-3 text-left text-sm text-[#442D1C] hover:bg-[#E8D1A7]/50"
                    >
                      + Add "{ingredientInput.trim()}"
                    </button>
                  )}

                </div>
              )}

            </div>
          </div>
        </div>
      </section>

      {/* Main content */}
      <section className="grid gap-10 lg:grid-cols-[220px_minmax(0,1fr)]">

        {/* Sidebar */}
        <aside>

          {/* Recipe search */}
          <div className="relative mb-7">
            <input
              type="text"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search recipes..."
              className="w-full border-b border-[#84592B]/30 bg-transparent px-2 py-3 text-sm text-[#442D1C] outline-none placeholder:text-[#84592B]/60 focus:border-[#743014]"
            />
          </div>

          <div className="mb-2 flex items-center justify-between">
            <h2 className="font-display text-xl text-[#442D1C]">
              Filter by
            </h2>

            <button
              type="button"
              onClick={clearFilters}
              className="text-[10px] font-semibold uppercase tracking-wider text-[#743014]"
            >
              Clear all
            </button>
          </div>

          <FilterGroup
            title="Cuisine"
            options={cuisines}
            selected={selectedCuisines}
            onToggle={(value) => toggleFilter(value, setSelectedCuisines)}
          />

          <FilterGroup
            title="Meal Type"
            options={mealTypes}
            selected={selectedMealTypes}
            onToggle={(value) => toggleFilter(value, setSelectedMealTypes)}
          />

          <FilterGroup
            title="Diet"
            options={dietaryOptions}
            selected={selectedDiets}
            onToggle={(value) => toggleFilter(value, setSelectedDiets)}
          />

          <div className="mt-6 text-xs text-[#84592B]">
            {filteredRecipes.length} recipes found
          </div>
        </aside>

        {/* Recipe grid */}
        <div>

          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#84592B]">
                Made for your next meal
              </p>

              <h2 className="mt-2 font-display text-3xl text-[#442D1C]">
                Explore recipes
              </h2>
            </div>

            <p className="text-xs text-[#84592B]">
              {filteredRecipes.length} results
            </p>
          </div>

          {filteredRecipes.length > 0 ? (
            <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 xl:grid-cols-3">

              {filteredRecipes.map((recipe) => (
                <Link
                  key={recipe.id}
                  to={`/recipes/${recipe.id}`}
                  state={{
                    searchPreferences,
                    searchQuery,
                  }}
                  className="group block"
                >

                  <div className="aspect-[4/5] overflow-hidden bg-[#E8D1A7]">
                    <img
                      src={recipe.image}
                      alt={recipe.name}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                  </div>

                  <div className="mt-4">
                    <div className="flex flex-wrap items-center gap-2 text-[10px] uppercase tracking-wider text-[#84592B]">
                      <span>{recipe.cuisine}</span>
                      <span>·</span>
                      <span>{recipe.difficulty}</span>
                      <span>·</span>
                      <span>{recipe.time}</span>
                    </div>

                    <h3 className="mt-2 font-display text-xl text-[#442D1C] transition group-hover:text-[#743014]">
                      {recipe.name}
                    </h3>

                    {ingredients.length > 0 && (
                      <p className="mt-2 text-xs text-[#84592B]">
                        {recipe.matchedIngredients.length} of {ingredients.length} ingredients matched
                      </p>
                    )}
                  </div>

                </Link>
              ))}

            </div>
          ) : (
            <div className="border-y border-[#84592B]/20 py-20 text-center">
              <h3 className="font-display text-2xl text-[#442D1C]">
                Nothing in the kitchen yet.
              </h3>

              <p className="mt-3 text-sm text-[#84592B]">
                Try different ingredients or clear your filters.
              </p>

              <button
                type="button"
                onClick={clearFilters}
                className="mt-6 rounded-full bg-[#743014] px-6 py-3 text-sm text-[#F5EBDD] transition hover:bg-[#442D1C]"
              >
                Explore all recipes
              </button>
            </div>
          )}

        </div>
      </section>
    </div>
  )
}

export default DiscoverRecipes
