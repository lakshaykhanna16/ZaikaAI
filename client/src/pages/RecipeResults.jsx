
import { useLocation, useNavigate } from 'react-router-dom'

const sampleRecipes = [
  {
    id: 1,
    name: 'Paneer Butter Masala',
    description: 'Rich, creamy tomato gravy with soft paneer.',
    time: '30 min',
    cuisine: 'Indian',
    difficulty: 'Easy',
    image:
      'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=800',
  },
  {
    id: 2,
    name: 'Vegetable Stir Fry',
    description: 'Fresh vegetables tossed in a flavourful sauce.',
    time: '20 min',
    cuisine: 'Chinese',
    difficulty: 'Easy',
    image:
      'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=800',
  },
  {
    id: 3,
    name: 'Creamy Tomato Pasta',
    description: 'A comforting pasta with a delicious tomato sauce.',
    time: '25 min',
    cuisine: 'Italian',
    difficulty: 'Easy',
    image:
      'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=800',
  },
]

function RecipeResults() {
  const location = useLocation()
  const navigate = useNavigate()

  const searchPreferences = location.state

  if (!searchPreferences) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-zaika-batter px-6 text-center">
        <h1 className="font-display text-3xl text-zaika-cocoa">
          Let's find something delicious.
        </h1>

        <p className="mt-3 text-zaika-cocoa/70">
          Start by telling us what's in your kitchen.
        </p>

        <button
          onClick={() => navigate('/discover')}
          className="mt-6 rounded-full bg-zaika-wine px-8 py-3 text-zaika-batter"
        >
          Explore Recipes
        </button>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-zaika-batter px-6 py-16">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-12">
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
            onClick={() => navigate('/discover')}
            className="mt-6 text-sm font-medium text-zaika-wine underline underline-offset-4"
          >
            ← Modify your search
          </button>
        </div>

        {/* Search Summary */}
        <section className="mb-12 rounded-2xl border border-zaika-caramel/20 bg-white/50 p-6">
          <h2 className="font-display text-xl text-zaika-cocoa">
            Your selections
          </h2>

          <div className="mt-4 flex flex-wrap gap-2">
            {searchPreferences.ingredients.map((item) => (
              <span
                key={item}
                className="rounded-full bg-zaika-wine/10 px-4 py-2 text-sm text-zaika-cocoa"
              >
                {item}
              </span>
            ))}

            {searchPreferences.cuisines.map((item) => (
              <span
                key={item}
                className="rounded-full bg-zaika-wine/10 px-4 py-2 text-sm text-zaika-cocoa"
              >
                {item}
              </span>
            ))}

            {searchPreferences.mealType && (
              <span className="rounded-full bg-zaika-wine/10 px-4 py-2 text-sm text-zaika-cocoa">
                {searchPreferences.mealType}
              </span>
            )}

            {searchPreferences.dietaryPreferences.map((item) => (
              <span
                key={item}
                className="rounded-full bg-zaika-wine/10 px-4 py-2 text-sm text-zaika-cocoa"
              >
                {item}
              </span>
            ))}
          </div>
        </section>

        {/* Results Heading */}
        <div className="mb-7 flex items-end justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-zaika-caramel">
              A little inspiration
            </p>

            <h2 className="mt-2 font-display text-3xl text-zaika-cocoa">
              Recipes to explore
            </h2>
          </div>

          <p className="text-sm text-zaika-cocoa/60">
            Sample recipes
          </p>
        </div>

        {/* Recipe Cards */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {sampleRecipes.map((recipe) => (
            <article
              key={recipe.id}
              className="group overflow-hidden rounded-2xl border border-zaika-caramel/15 bg-white/70 transition hover:-translate-y-1 hover:shadow-lg"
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

                <div className="mt-6 border-t border-zaika-caramel/15 pt-4">
                  <span className="text-sm text-zaika-cocoa">
                    ◷ {recipe.time}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

      </div>
    </main>
  )
}

export default RecipeResults
