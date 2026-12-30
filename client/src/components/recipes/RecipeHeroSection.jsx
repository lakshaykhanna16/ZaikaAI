function RecipeHeroSection({ recipe, onBack }) {
  return (
    <section className="relative h-[65vh] min-h-[450px] overflow-hidden">
      <img
        src={recipe.image}
        alt={recipe.name}
        className="h-full w-full object-cover"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-[#22160F]/90 via-black/20 to-transparent" />

      <button
        onClick={onBack}
        className="absolute left-8 top-28 z-10 rounded-full border border-white/50 bg-[#22160F]/50 px-5 py-2 text-white backdrop-blur-sm transition hover:bg-white hover:text-[#442D1C]"
      >
        ← Back
      </button>

      <div className="absolute bottom-0 left-0 max-w-4xl p-8 text-white md:p-16">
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
  )
}

export default RecipeHeroSection
