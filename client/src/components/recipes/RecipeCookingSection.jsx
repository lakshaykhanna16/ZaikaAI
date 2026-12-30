import { getProgressPercentage } from '../../utils/progress.js'

function RecipeCookingSection({
  recipe,
  adjustedIngredients,
  servings,
  onDecreaseServings,
  onIncreaseServings,
  checkedIngredients,
  completedSteps,
  activeStep,
  onToggleIngredient,
  onCompleteStep,
  onPreviousStep,
  onSelectStep,
}) {
  const ingredientProgress = getProgressPercentage(
    checkedIngredients.length,
    recipe.ingredients.length
  )

  const cookingProgress = getProgressPercentage(
    completedSteps.length,
    recipe.instructions.length
  )

  const currentStepIsComplete = completedSteps.includes(activeStep)

  return (
    <section className="mx-auto max-w-6xl px-6 pb-24 md:px-12">
      <div className="grid grid-cols-1 gap-16 md:grid-cols-2">
        <div>
          <p className="mb-3 text-sm uppercase tracking-[0.25em] text-[#84592B]">
            01 — What You'll Need
          </p>

          <h2 className="mb-4 font-display text-4xl text-[#442D1C]">
            Ingredients
          </h2>

          <p className="mb-6 text-[#84592B]">
            Gather everything before you begin.
          </p>

          <div className="mb-8 flex items-center justify-between rounded-xl border border-[#84592B]/20 bg-white/50 p-4">
            <div>
              <p className="font-medium text-[#442D1C]">
                Adjust servings
              </p>
              <p className="mt-1 text-xs text-[#84592B]">
                Ingredient quantities update automatically
              </p>
            </div>

            <div className="flex items-center gap-4">
              <button
                onClick={onDecreaseServings}
                disabled={servings <= 1}
                aria-label="Decrease servings"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#84592B]/30 text-lg text-[#442D1C] transition hover:bg-[#84592B]/10 disabled:cursor-not-allowed disabled:opacity-30"
              >
                −
              </button>

              <span className="min-w-6 text-center font-display text-2xl text-[#442D1C]">
                {servings}
              </span>

              <button
                onClick={onIncreaseServings}
                aria-label="Increase servings"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#442D1C] text-lg text-[#F5EBDD] transition hover:bg-[#743014]"
              >
                +
              </button>
            </div>
          </div>

          <div className="mb-8">
            <div className="mb-2 flex justify-between text-sm text-[#84592B]">
              <span>Preparation progress</span>
              <span>
                {checkedIngredients.length}/{recipe.ingredients.length}
              </span>
            </div>

            <div className="h-2 w-full overflow-hidden rounded-full bg-[#84592B]/15">
              <div
                className="h-full rounded-full bg-[#9D9167] transition-all duration-300"
                style={{ width: `${ingredientProgress}%` }}
              />
            </div>
          </div>

          <div className="space-y-4">
            {adjustedIngredients.map((ingredient, index) => {
              const isChecked = checkedIngredients.includes(index)

              return (
                <label
                  key={`${ingredient.name}-${index}`}
                  className="group flex cursor-pointer items-center gap-4 border-b border-[#84592B]/15 pb-4"
                >
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => onToggleIngredient(index)}
                    className="h-5 w-5 cursor-pointer accent-[#84592B]"
                  />

                  <span
                    className={`flex-1 text-[#442D1C] transition ${
                      isChecked ? 'line-through opacity-50' : ''
                    }`}
                  >
                    {ingredient.name}
                  </span>

                  <span className="text-sm text-[#84592B]">
                    {ingredient.quantity}
                  </span>
                </label>
              )
            })}
          </div>
        </div>

        <div>
          <p className="mb-3 text-sm uppercase tracking-[0.25em] text-[#84592B]">
            02 — Let's Get Cooking
          </p>

          <h2 className="mb-4 font-display text-4xl text-[#442D1C]">
            Instructions
          </h2>

          <p className="mb-8 text-[#84592B]">
            Follow each step and enjoy the process.
          </p>

          <div className="mb-8">
            <div className="mb-2 flex justify-between text-sm text-[#84592B]">
              <span>Cooking progress</span>
              <span>
                {completedSteps.length}/{recipe.instructions.length} steps
              </span>
            </div>

            <div className="h-2 w-full overflow-hidden rounded-full bg-[#84592B]/15">
              <div
                className="h-full rounded-full bg-[#9D9167] transition-all duration-300"
                style={{ width: `${cookingProgress}%` }}
              />
            </div>
          </div>

          <div className="rounded-2xl border border-[#84592B]/20 bg-white/60 p-6">
            <div className="mb-6 flex items-center justify-between">
              <span className="text-xs uppercase tracking-[0.2em] text-[#84592B]">
                Step {activeStep + 1} of {recipe.instructions.length}
              </span>

              {currentStepIsComplete && (
                <span className="text-xs font-medium text-[#6D7951]">
                  ✓ Completed
                </span>
              )}
            </div>

            <p className="font-display text-2xl leading-relaxed text-[#442D1C]">
              {recipe.instructions[activeStep]}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                onClick={onPreviousStep}
                disabled={activeStep === 0}
                className="rounded-full border border-[#84592B]/30 px-5 py-3 text-sm text-[#442D1C] transition hover:bg-[#84592B]/10 disabled:cursor-not-allowed disabled:opacity-30"
              >
                ← Previous
              </button>

              <button
                onClick={onCompleteStep}
                disabled={currentStepIsComplete}
                className="rounded-full bg-[#442D1C] px-5 py-3 text-sm text-[#F5EBDD] transition hover:bg-[#743014] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {activeStep === recipe.instructions.length - 1
                  ? 'Finish cooking'
                  : 'Complete & continue'}
              </button>
            </div>
          </div>

          <div className="mt-10 space-y-5">
            <p className="text-xs uppercase tracking-[0.2em] text-[#84592B]">
              All steps
            </p>

            {recipe.instructions.map((instruction, index) => {
              const isComplete = completedSteps.includes(index)
              const isActive = activeStep === index

              return (
                <button
                  key={`${index}-${instruction}`}
                  onClick={() => onSelectStep(index)}
                  className={`flex w-full items-start gap-5 rounded-xl p-4 text-left transition ${
                    isActive ? 'bg-[#84592B]/10' : 'hover:bg-[#84592B]/5'
                  }`}
                >
                  <span
                    className={`font-display text-2xl italic ${
                      isComplete ? 'text-[#6D7951]' : 'text-[#9D9167]'
                    }`}
                  >
                    {isComplete ? '✓' : String(index + 1).padStart(2, '0')}
                  </span>

                  <span
                    className={`flex-1 text-sm leading-relaxed ${
                      isComplete
                        ? 'text-[#84592B]/60 line-through'
                        : 'text-[#442D1C]'
                    }`}
                  >
                    {instruction}
                  </span>
                </button>
              )
            })}
          </div>

          {completedSteps.length === recipe.instructions.length && (
            <div className="mt-8 rounded-2xl bg-[#9D9167]/15 p-6 text-center">
              <h3 className="font-display text-2xl text-[#442D1C]">
                You've done it!
              </h3>

              <p className="mt-2 text-sm text-[#84592B]">
                Your cooking journey is complete. Enjoy your meal!
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default RecipeCookingSection
