import { Link } from 'react-router-dom'

function RecipeResultsSection({
  recipes,
  ingredients,
  searchPreferences,
  searchQuery,
  onClearFilters,
}) {
  return (
    <section>
      <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-zaika-caramel">
            A little inspiration
          </p>

          <h2 className="mt-2 font-display text-3xl text-zaika-cocoa">
            Recipes to explore
          </h2>
        </div>

        <div className="flex items-center gap-4">
          <p className="text-sm text-zaika-cocoa/60">
            {recipes.length} {recipes.length === 1 ? 'recipe' : 'recipes'}
          </p>

          <button
            onClick={onClearFilters}
            className="text-sm font-medium text-zaika-wine underline underline-offset-4"
          >
            Clear filters
          </button>
        </div>
      </div>

      {recipes.length > 0 ? (
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {recipes.map((recipe) => (
            <Link
              key={recipe.id}
              to={`/recipes/${recipe.id}`}
              state={{ searchPreferences, searchQuery }}
              className="group block cursor-pointer overflow-hidden rounded-2xl border border-zaika-caramel/15 bg-white/70 transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={recipe.image}
                  alt={recipe.name}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>

              <div className="p-6">
                <div className="flex flex-wrap gap-2 text-xs text-zaika-caramel">
                  <span>{recipe.cuisine}</span>
                  <span>·</span>
                  <span>{recipe.difficulty}</span>
                </div>

                <h3 className="mt-3 font-display text-2xl text-zaika-cocoa">
                  {recipe.name}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-zaika-cocoa/70">
                  {recipe.description}
                </p>

                {ingredients.length > 0 && (
                  <p className="mt-4 text-xs font-medium text-zaika-wine">
                    {recipe.matchedIngredients.length} of {ingredients.length}{' '}
                    ingredients matched
                  </p>
                )}

                <div className="mt-6 flex items-center justify-between border-t border-zaika-caramel/15 pt-4">
                  <span className="text-sm text-zaika-cocoa">
                    ◷ {recipe.time}
                  </span>

                  <span className="text-sm font-medium text-zaika-wine transition group-hover:translate-x-1">
                    View recipe →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-zaika-caramel/20 bg-white/50 px-6 py-16 text-center">
          <h3 className="font-display text-2xl text-zaika-cocoa">
            No recipes found just yet.
          </h3>

          <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-zaika-cocoa/70">
            Try changing your ingredients or preferences, or clear your filters
            to explore the complete collection.
          </p>

          <button
            onClick={onClearFilters}
            className="mt-6 rounded-full bg-zaika-wine px-7 py-3 text-sm font-medium text-zaika-batter transition hover:bg-zaika-cocoa"
          >
            Show all recipes
          </button>
        </div>
      )}
    </section>
  )
}

export default RecipeResultsSection
