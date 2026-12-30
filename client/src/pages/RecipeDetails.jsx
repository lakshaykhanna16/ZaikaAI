import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import recipes from '../data/recipes'

function RecipeDetails() {
  const { recipeId } = useParams()
  const navigate = useNavigate()

  const recipe = recipes.find(
    (item) => item.id === recipeId
  )

  const [checkedIngredients, setCheckedIngredients] = useState([])

  const toggleIngredient = (index) => {
    setCheckedIngredients((previous) =>
      previous.includes(index)
        ? previous.filter((item) => item !== index)
        : [...previous, index]
    )
  }

  const progress = recipe
    ? Math.round(
        (checkedIngredients.length / recipe.ingredients.length) * 100
      )
    : 0

  if (!recipe) {
    return (
      <main className="min-h-screen bg-[#F5EBDD] flex flex-col items-center justify-center text-center px-6">
        <h1 className="font-display text-4xl text-[#442D1C] mb-4">
          Recipe not found
        </h1>

        <p className="text-[#84592B] mb-6">
          Looks like this recipe isn't in our kitchen yet.
        </p>

        <button
          onClick={() => navigate('/recipes')}
          className="bg-[#442D1C] text-[#F5EBDD] px-6 py-3 rounded-full hover:bg-[#743014] transition"
        >
          Back to recipes
        </button>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-[#F5EBDD]">

      {/* Recipe Hero */}
      <section className="relative h-[65vh] min-h-[450px] overflow-hidden">

        <img
          src={recipe.image}
          alt={recipe.name}
          className="w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#22160F]/90 via-black/20 to-transparent" />

        <button
          onClick={() => navigate(-1)}
          className="absolute left-8 top-28 z-10 rounded-full border border-white/50 bg-[#22160F]/50 px-5 py-2 text-white backdrop-blur-sm transition hover:bg-white hover:text-[#442D1C]"
        >
          ← Back
        </button>

        <div className="absolute bottom-0 left-0 p-8 md:p-16 text-white max-w-4xl">

          <p className="uppercase tracking-[0.3em] text-sm mb-4 text-[#E8D1A7]">
            {recipe.cuisine} · {recipe.difficulty}
          </p>

          <h1 className="font-display text-5xl md:text-7xl mb-5">
            {recipe.name}
          </h1>

          <p className="text-white/80 text-base md:text-lg max-w-2xl">
            {recipe.description}
          </p>

        </div>
      </section>

      {/* Recipe Information */}
      <section className="max-w-6xl mx-auto px-6 md:px-12 py-12">

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 border-y border-[#84592B]/20 py-8">

          <div>
            <p className="text-sm uppercase tracking-widest text-[#84592B] mb-2">
              Preparation
            </p>
            <h3 className="font-display text-2xl text-[#442D1C]">
              {recipe.prepTime}
            </h3>
          </div>

          <div>
            <p className="text-sm uppercase tracking-widest text-[#84592B] mb-2">
              Cooking
            </p>
            <h3 className="font-display text-2xl text-[#442D1C]">
              {recipe.cookTime}
            </h3>
          </div>

          <div>
            <p className="text-sm uppercase tracking-widest text-[#84592B] mb-2">
              Servings
            </p>
            <h3 className="font-display text-2xl text-[#442D1C]">
              {recipe.servings}
            </h3>
          </div>

          <div>
            <p className="text-sm uppercase tracking-widest text-[#84592B] mb-2">
              Difficulty
            </p>
            <h3 className="font-display text-2xl text-[#442D1C]">
              {recipe.difficulty}
            </h3>
          </div>

        </div>
      </section>

      {/* Ingredients and Instructions */}
      <section className="max-w-6xl mx-auto px-6 md:px-12 pb-24">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">

          {/* Ingredients */}
          <div>

            <p className="text-sm uppercase tracking-[0.25em] text-[#84592B] mb-3">
              01 — What You'll Need
            </p>

            <h2 className="font-display text-4xl text-[#442D1C] mb-4">
              Ingredients
            </h2>

            <p className="text-[#84592B] mb-8">
              Gather everything before you begin.
            </p>

            {/* Progress */}
            <div className="mb-8">

              <div className="flex justify-between text-sm text-[#84592B] mb-2">
                <span>Preparation progress</span>
                <span>{checkedIngredients.length}/{recipe.ingredients.length}</span>
              </div>

              <div className="w-full h-2 bg-[#84592B]/15 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#9D9167] rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>

            </div>

            {/* Ingredient Checklist */}
            <div className="space-y-4">

              {recipe.ingredients.map((ingredient, index) => (
                <label
                  key={index}
                  className="flex items-center gap-4 border-b border-[#84592B]/15 pb-4 cursor-pointer group"
                >

                  <input
                    type="checkbox"
                    checked={checkedIngredients.includes(index)}
                    onChange={() => toggleIngredient(index)}
                    className="w-5 h-5 accent-[#84592B] cursor-pointer"
                  />

                  <span
                    className={`flex-1 text-[#442D1C] transition ${
                      checkedIngredients.includes(index)
                        ? 'line-through opacity-50'
                        : ''
                    }`}
                  >
                    {ingredient.name}
                  </span>

                  <span className="text-sm text-[#84592B]">
                    {ingredient.quantity}
                  </span>

                </label>
              ))}

            </div>

          </div>

          {/* Instructions */}
          <div>

            <p className="text-sm uppercase tracking-[0.25em] text-[#84592B] mb-3">
              02 — Let's Get Cooking
            </p>

            <h2 className="font-display text-4xl text-[#442D1C] mb-4">
              Instructions
            </h2>

            <p className="text-[#84592B] mb-8">
              Follow each step and enjoy the process.
            </p>

            <div className="space-y-8">

              {recipe.instructions.map((instruction, index) => (
                <div
                  key={index}
                  className="flex gap-5"
                >

                  <span className="font-display text-3xl italic text-[#9D9167]">
                    {String(index + 1).padStart(2, '0')}
                  </span>

                  <p className="text-[#442D1C] leading-relaxed pt-1">
                    {instruction}
                  </p>

                </div>
              ))}

            </div>

          </div>

        </div>

      </section>

    </main>
  )
}

export default RecipeDetails
