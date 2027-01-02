import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getDiscoverRecipes } from '../../services/recipes.js'

function DiscoverRecipes() {
  const [recipes, setRecipes] = useState([])
  const [searchQuery, setSearchQuery] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function loadRecipes() {
      try {
        const data = await getDiscoverRecipes()
        setRecipes(data)
      } catch (error) {
        setError(error.message)
      } finally {
        setLoading(false)
      }
    }

    loadRecipes()
  }, [])

  const filteredRecipes = recipes.filter((recipe) =>
    recipe.name.toLowerCase().includes(searchQuery.toLowerCase())
  )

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

      {/* Main content */}
      <section className="grid gap-10 lg:grid-cols-[220px_minmax(0,1fr)]">

        {/* Sidebar */}
        <aside>
          <div className="mb-7">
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
              Discover
            </h2>
          </div>

          <p className="mt-4 text-xs leading-relaxed text-[#84592B]">
            Explore recipes from different cuisines and find something
            delicious to cook.
          </p>

          <div className="mt-6 text-xs text-[#84592B]">
            {recipes.length} recipes available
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

          {/* Loading state */}
          {loading ? (
            <p className="py-16 text-center text-sm text-[#84592B]">
              Discovering delicious recipes...
            </p>
          ) : error ? (
            /* Error state */
            <div className="border-y border-[#84592B]/20 py-16 text-center">
              <h3 className="font-display text-2xl text-[#442D1C]">
                Something went wrong.
              </h3>

              <p className="mt-3 text-sm text-[#84592B]">
                {error}
              </p>
            </div>
          ) : filteredRecipes.length > 0 ? (
            /* Recipe cards */
            <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 xl:grid-cols-3">

              {filteredRecipes.map((recipe) => (
                <Link
                  key={recipe.id}
                  to={`/recipes/${recipe.id}`}
                  className="group block"
                >

                  <div className="aspect-[4/5] overflow-hidden bg-[#E8D1A7]">
                    <img
                      src={recipe.image}
                      alt={recipe.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                  </div>

                  <div className="mt-4">
                    <h3 className="font-display text-xl text-[#442D1C] transition group-hover:text-[#743014]">
                      {recipe.name}
                    </h3>
                  </div>

                </Link>
              ))}

            </div>
          ) : (
            /* Empty state */
            <div className="border-y border-[#84592B]/20 py-20 text-center">
              <h3 className="font-display text-2xl text-[#442D1C]">
                No recipes found.
              </h3>

              <p className="mt-3 text-sm text-[#84592B]">
                Try searching for something else.
              </p>
            </div>
          )}

        </div>
      </section>
    </div>
  )
}

export default DiscoverRecipes
