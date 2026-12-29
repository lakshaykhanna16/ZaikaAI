const recipes = [
    {
        id: 1,
        name: "Pizza",
        description: "A delicious classic with a golden, crispy crust.",
        image: "/images/zaika-hero.jpeg",
        cookingTime: 20,
        category: "Italian"
    },
    {
        id: 2,
        name: "Momos",
        description: "Soft, flavourful bites served with a spicy dip.",
        image: "/images/zaika-hero.jpeg",
        cookingTime: 30,
        category: "Asian"
    },
    {
        id: 3,
        name: "Spring Rolls",
        description: "Crispy rolls packed with a delicious filling.",
        image: "/images/zaika-hero.jpeg",
        cookingTime: 25,
        category: "Snacks"
    }
]

function Featured() {
    return (
        <section className="relative border-t border-zaika-caramel/15 bg-[#F5EBDD] px-6 py-24 md:px-12 md:py-32">

            {/* Section heading */}
            <div className="mx-auto mb-14 max-w-7xl">
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-zaika-caramel">
                    A LITTLE INSPIRATION
                </p>

                <h2 className="mt-5 font-display text-4xl text-zaika-cocoa md:text-6xl">
                    Something worth <span className="italic">savouring.</span>
                </h2>

                <p className="mt-5 max-w-lg text-sm leading-7 text-zaika-cocoa/70 md:text-base">
                    A few delicious ideas to get you started.
                    Your next favourite meal might be right here.
                </p>
            </div>

            {/* Recipe cards */}
            <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">

                {recipes.map((recipe) => (
                    <article
                        key={recipe.id}
                        className="group overflow-hidden rounded-2xl border border-zaika-caramel/15 bg-white/60 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-zaika-cocoa/10"
                    >

                        {/* Recipe image */}
                        <div className="relative h-64 overflow-hidden">
                            <img
                                src={recipe.image}
                                alt={recipe.name}
                                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />

                            <span className="absolute left-5 top-5 rounded-full bg-zaika-batter/95 px-4 py-2 text-xs font-medium uppercase tracking-wider text-zaika-wine">
                                {recipe.category}
                            </span>
                        </div>

                        {/* Recipe information */}
                        <div className="p-7">

                            <div className="flex items-center justify-between gap-3">
                                <h3 className="font-display text-2xl text-zaika-cocoa">
                                    {recipe.name}
                                </h3>

                                <span className="shrink-0 text-xs text-zaika-caramel">
                                    {recipe.cookingTime} min
                                </span>
                            </div>

                            <p className="mt-4 text-sm leading-7 text-zaika-cocoa/65">
                                {recipe.description}
                            </p>

                            <div className="mt-6 border-t border-zaika-caramel/20 pt-5">
                                <span className="text-xs font-semibold uppercase tracking-wider text-zaika-wine transition-all group-hover:tracking-[0.15em]">
                                    Discover recipe ↗
                                </span>
                            </div>

                        </div>
                    </article>
                ))}

            </div>
            <div className="mx-auto mt-16 max-w-7xl text-right">
                <p className="text-[10px] tracking-[0.25em] text-zaika-caramel/60">
                    03 — A LITTLE INSPIRATION
                </p>
            </div>
        </section>

    )
}

export default Featured
