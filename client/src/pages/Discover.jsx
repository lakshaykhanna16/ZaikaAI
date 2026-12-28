import { useState } from 'react'

function Discover() {
    const [ingredientInput, setIngredientInput] = useState('')
    const [ingredients, setIngredients] = useState([])

    // Add an ingredient
    function addIngredient() {
        const newIngredient = ingredientInput.trim()

        if (newIngredient === '') {
            return
        }

        // Avoid duplicate ingredients
        const alreadyExists = ingredients.some(
            (ingredient) => ingredient.toLowerCase() === newIngredient.toLowerCase()
        )

        if (alreadyExists) {
            setIngredientInput('')
            return
        }

        setIngredients([...ingredients, newIngredient])
        setIngredientInput('')
    }

    // Remove an ingredient
    function removeIngredient(ingredientToRemove) {
        setIngredients(
            ingredients.filter(
                (ingredient) => ingredient !== ingredientToRemove
            )
        )
    }

    return (
        <main className="min-h-screen bg-zaika-batter">

            {/* DISCOVER INTRO */}
            <section className="relative flex min-h-[480px] flex-col items-center justify-center bg-zaika-wine px-6 pb-16 pt-36 text-center md:min-h-[540px] md:px-12 md:pt-40">
                <p className="text-xs font-medium uppercase tracking-[0.3em] text-zaika-batter/70">
                    YOUR NEXT FAVOURITE MEAL
                </p>

                <h1 className="mt-7 font-display text-5xl leading-[1.15] text-zaika-batter md:text-7xl">
                    What's cooking
                    <br />
                    <span className="italic text-white">today?</span>
                </h1>

                <p className="mx-auto mt-7 max-w-xl text-sm leading-7 text-zaika-batter/70 md:text-base">
                    Tell us what's in your kitchen. We'll help you turn everyday ingredients
                    into something wonderful.
                </p>
            </section>

            {/* INGREDIENT SEARCH */}
            <section className="bg-zaika-batter px-6 py-24 md:px-12 md:py-28">
                <div className="mx-auto max-w-4xl">

                    <div className="text-center">
                        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-zaika-caramel">
                            START WITH WHAT YOU HAVE
                        </p>

                        <h2 className="mt-5 font-display text-4xl text-zaika-cocoa md:text-5xl">
                            What's in your kitchen?
                        </h2>

                        <p className="mt-5 text-sm leading-7 text-zaika-cocoa/70">
                            Add a few ingredients and let the inspiration begin.
                        </p>
                    </div>

                    {/* Input and button */}
                    <div className="mx-auto mt-12 flex max-w-2xl flex-col gap-4 sm:flex-row">
                        <input
                            type="text"
                            placeholder="e.g. Paneer, tomatoes, onion..."
                            value={ingredientInput}
                            onChange={(event) => setIngredientInput(event.target.value)}
                            onKeyDown={(event) => {
                                if (event.key === 'Enter') {
                                    addIngredient()
                                }
                            }}
                            className="min-w-0 flex-1 rounded-full border border-zaika-caramel/30 bg-white/50 px-7 py-5 text-zaika-cocoa outline-none transition-all placeholder:text-zaika-cocoa/40 focus:border-zaika-wine"
                        />

                        <button
                            type="button"
                            onClick={addIngredient}
                            className="shrink-0 rounded-full bg-zaika-wine px-9 py-5 text-sm font-medium text-zaika-batter transition-colors hover:bg-zaika-cocoa"
                        >
                            Add ingredient +
                        </button>
                    </div>

                    {/* Ingredient chips */}
                    <div className="mt-10 min-h-20">
                        {ingredients.length === 0 ? (
                            <p className="text-center text-sm italic text-zaika-cocoa/60">
                                Your ingredient list is empty. Let's add something!
                            </p>
                        ) : (
                            <div className="flex flex-wrap justify-center gap-3">
                                {ingredients.map((ingredient) => (
                                    <div
                                        key={ingredient.toLowerCase()}
                                        className="flex items-center gap-3 rounded-full border border-zaika-caramel/30 bg-white/60 px-5 py-3 text-sm text-zaika-cocoa"
                                    >
                                        <span>{ingredient}</span>

                                        <button
                                            type="button"
                                            onClick={() => removeIngredient(ingredient)}
                                            aria-label={`Remove ${ingredient}`}
                                            className="text-lg leading-none text-zaika-caramel transition-colors hover:text-zaika-wine"
                                        >
                                            ×
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Discover recipes action */}
                    <div className="mt-12 text-center">
                        <button
                            type="button"
                            disabled={ingredients.length === 0}
                            onClick={() => {
                                console.log('Ingredients selected:', ingredients)
                            }}
                            className="rounded-full bg-zaika-wine px-10 py-4 text-sm font-medium tracking-wide text-zaika-batter transition-all hover:bg-zaika-cocoa disabled:cursor-not-allowed disabled:opacity-40"
                        >
                            DISCOVER RECIPES <span className="ml-2">↗</span>
                        </button>

                        <p className="mt-4 text-xs text-zaika-cocoa/50">
                            Your ingredients will help us find recipes for you.
                        </p>
                    </div>

                </div>
            </section>

        </main>
    )
}

export default Discover
