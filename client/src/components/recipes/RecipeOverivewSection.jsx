const recipeFacts = [
  { label: 'Preparation', key: 'prepTime' },
  { label: 'Cooking', key: 'cookTime' },
  { label: 'Total time', key: 'time' },
  { label: 'Difficulty', key: 'difficulty' },
]

function RecipeOverviewSection({
  recipe,
  adjustedIngredients,
  servings,
  onDecreaseServings,
  onIncreaseServings,
  onStartCooking,
  onBack,
}) {
  return (
    <>
      <section className="relative h-[60vh] min-h-[420px] overflow-hidden">
        <img
          src={recipe.image}
          alt={recipe.name}
          className="h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#22160F]/90 via-black/20 to-transparent" />

        <button
          onClick={onBack}
          className="absolute left-5 top-24 rounded-full border border-white/50 bg-[#22160F]/50 px-5 py-2 text-white backdrop-blur-sm transition hover:bg-white hover:text-[#442D1C] md:left-10"
        >
          ← Back to recipes
        </button>

        <div className="absolute bottom-0 max-w-4xl p-6 text-white md:p-16">
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-[#E8D1A7]">
            {recipe.cuisine} · {recipe.difficulty}
          </p>

          <h1 className="mb-5 font-display text-5xl md:text-7xl">
            {recipe.name}
          </h1>

          <p className="max-w-2xl text-base text-white/80 md:text-lg">
            {recipe.description}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-12 md:px-12">
        <div className="grid grid-cols-2 gap-6 border-y border-[#84592B]/20 py-8 md:grid-cols-4">
          {recipeFacts.map(({ label, key }) => (
            <div key={key}>
              <p className="mb-2 text-xs uppercase tracking-widest text-[#84592B] md:text-sm">
                {label}
              </p>
              <h2 className="font-display text-2xl text-[#442D1C]">
                {recipe[key]}
              </h2>
            </div>
          ))}
        </div>

        <div className="grid gap-12 py-12 md:grid-cols-[1fr_1.2fr] md:gap-20">
          <div>
            <p className="mb-3 text-xs uppercase tracking-[0.25em] text-[#84592B]">
              Before you begin
            </p>

            <h2 className="mb-6 font-display text-4xl text-[#442D1C]">
              Gather your ingredients
            </h2>

            <div className="mb-6 flex items-center justify-between rounded-xl border border-[#84592B]/20 bg-white/50 p-4">
              <div>
                <p className="font-medium text-[#442D1C]">
                  Servings
                </p>
                <p className="mt-1 text-xs text-[#84592B]">
                  Adjust ingredient quantities
                </p>
              </div>

              <div className="flex items-center gap-4">
                <button
                  onClick={onDecreaseServings}
                  disabled={servings <= 1}
                  aria-label="Decrease servings"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#84592B]/30 text-lg text-[#442D1C] disabled:opacity-30"
                >
                  −
                </button>

                <span className="min-w-6 text-center font-display text-2xl text-[#442D1C]">
                  {servings}
                </span>

                <button
                  onClick={onIncreaseServings}
                  aria-label="Increase servings"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-[#442D1C] text-lg text-[#F5EBDD]"
                >
                  +
                </button>
              </div>
            </div>

            <div className="space-y-4">
              {adjustedIngredients.map((ingredient, index) => (
                <div
                  key={`${ingredient.name}-${index}`}
                  className="flex items-center justify-between gap-4 border-b border-[#84592B]/15 pb-3"
                >
                  <span className="text-[#442D1C]">
                    {ingredient.name}
                  </span>
                  <span className="text-sm text-[#84592B]">
                    {ingredient.quantity}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-center">
            <p className="mb-3 text-xs uppercase tracking-[0.25em] text-[#84592B]">
              Made for your kitchen
            </p>

            <h2 className="mb-5 font-display text-4xl leading-tight text-[#442D1C] md:text-5xl">
              Everything ready?
              <br />
              Let's make something delicious.
            </h2>

            <p className="mb-8 leading-relaxed text-[#84592B]">
              Follow each instruction at your own pace. We'll keep your
              ingredients, progress and cooking timer close by while you cook.
            </p>

            <div className="mb-8 rounded-2xl border border-[#84592B]/20 bg-white/50 p-6">
              <p className="mb-3 text-xs uppercase tracking-[0.2em] text-[#84592B]">
                Your cooking session includes
              </p>

              <div className="space-y-3 text-[#442D1C]">
                <p>✓ Step-by-step cooking instructions</p>
                <p>✓ Ingredient checklist</p>
                <p>✓ Individual cooking timer</p>
                <p>✓ Visual guidance for every step</p>
              </div>
            </div>

            <button
              onClick={onStartCooking}
              className="w-full rounded-full bg-[#442D1C] px-8 py-4 text-base font-medium text-[#F5EBDD] transition hover:bg-[#743014] md:w-fit"
            >
              Start Cooking →
            </button>

            <p className="mt-4 text-xs text-[#84592B]/70">
              Take your time. The kitchen is yours.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}

export default RecipeOverviewSection
