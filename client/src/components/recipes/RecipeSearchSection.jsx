function RecipeSearchSection({
  ingredients,
  cuisines,
  mealType,
  dietaryPreferences,
  searchQuery,
  onSearchChange,
  onModifySearch,
}) {
  const selections = [
    ...ingredients,
    ...cuisines,
    ...(mealType ? [mealType] : []),
    ...dietaryPreferences,
  ]

  return (
    <>
      <header className="mb-12">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-zaika-caramel">
          Your recipe collection
        </p>

        <h1 className="mt-4 font-display text-4xl text-zaika-cocoa md:text-5xl">
          A little inspiration for your kitchen.
        </h1>

        <p className="mt-4 max-w-2xl text-zaika-cocoa/70">
          Here are some ideas to get you cooking.
        </p>

        <button
          onClick={onModifySearch}
          className="mt-6 text-sm font-medium text-zaika-wine underline underline-offset-4"
        >
          ← Modify your search
        </button>
      </header>

      <section className="mb-12 rounded-2xl border border-zaika-caramel/20 bg-white/50 p-6">
        <h2 className="font-display text-xl text-zaika-cocoa">
          Your selections
        </h2>

        <div className="mt-4 flex flex-wrap gap-2">
          {selections.length > 0 ? (
            selections.map((selection, index) => (
              <span
                key={`${selection}-${index}`}
                className="rounded-full bg-zaika-wine/10 px-4 py-2 text-sm text-zaika-cocoa"
              >
                {selection}
              </span>
            ))
          ) : (
            <p className="text-sm text-zaika-cocoa/60">
              Showing all available recipes.
            </p>
          )}
        </div>
      </section>

      <div className="mb-10">
        <label
          htmlFor="recipe-search"
          className="mb-2 block text-sm font-medium text-zaika-cocoa"
        >
          Looking for something specific?
        </label>

        <input
          id="recipe-search"
          type="text"
          value={searchQuery}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Search recipes or ingredients..."
          className="w-full rounded-xl border border-zaika-caramel/20 bg-white/70 px-5 py-4 text-zaika-cocoa outline-none transition placeholder:text-zaika-cocoa/40 focus:border-zaika-caramel sm:max-w-xl"
        />
      </div>
    </>
  )
}

export default RecipeSearchSection
