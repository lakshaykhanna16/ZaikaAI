const recipeFacts = [
  { label: 'Preparation', key: 'prepTime' },
  { label: 'Cooking', key: 'cookTime' },
  { label: 'Servings', key: 'servings' },
  { label: 'Difficulty', key: 'difficulty' },
]

function RecipeInformationSection({ recipe }) {
  return (
    <section className="mx-auto max-w-6xl px-6 py-12 md:px-12">
      <div className="grid grid-cols-2 gap-6 border-y border-[#84592B]/20 py-8 md:grid-cols-4">
        {recipeFacts.map(({ label, key }) => (
          <div key={key}>
            <p className="mb-2 text-sm uppercase tracking-widest text-[#84592B]">
              {label}
            </p>
            <h2 className="font-display text-2xl text-[#442D1C]">
              {recipe[key]}
            </h2>
          </div>
        ))}
      </div>
    </section>
  )
}

export default RecipeInformationSection
