import { useState } from 'react';

function Home() {
    // Store what the user is currently typing
    const [ingredientInput, setIngredientInput] = useState("");

    // Store all added ingredients
    const [ingredients, setIngredients] = useState([]);

    // Add a new ingredient to the list
    function addIngredient() {
        const newIngredient = ingredientInput.trim();

        // Don't add an empty ingredient
        if (newIngredient === "") {
            return;
        }

        // Add the new ingredient without changing the old array
        setIngredients([...ingredients, newIngredient]);

        // Clear the input after adding
        setIngredientInput("");
    }

    // Remove an ingredient from the list
    function removeIngredient(ingredientToRemove) {
        const updatedIngredients = ingredients.filter(
            (ingredient) => ingredient !== ingredientToRemove
        );

        setIngredients(updatedIngredients);
    }

    return (
        <main>
            {/* FULL SCREEN HERO */}
            <section className="relative flex min-h-screen items-center overflow-hidden bg-zaika-wine">

                {/* Background image */}
                <div className="absolute inset-y-0 right-0 w-full md:w-[58%]">
                    <img
                        src="/images/zaika-hero.jpeg"
                        alt="Beautifully presented Indian food"
                        className="h-full w-full object-cover"
                    />

                    {/* Image overlay */}
                    <div className="absolute inset-0 bg-gradient-to-r from-zaika-wine via-zaika-wine/30 to-transparent"></div>
                </div>

                {/* Hero content */}
                <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-16 pt-32 md:px-12">
                    <div className="max-w-2xl">
                        <p className="mb-7 text-xs font-medium uppercase tracking-[0.3em] text-zaika-batter/80">
                            A new way to experience food
                        </p>

                        <h1 className="font-display text-6xl font-medium leading-[1.08] tracking-tight text-zaika-batter sm:text-7xl lg:text-8xl">
                            Made with
                            <br />
                            what you
                            <br />
                            <span className="italic text-white">
                                have.
                            </span>
                        </h1>

                        <p className="mt-7 max-w-sm text-sm leading-7 text-zaika-batter/75 md:text-base">
                            Your ingredients. Your cravings.
                            A little inspiration from ZaikaAI.
                        </p>

                        <a
                            href="#discover"
                            className="mt-10 inline-flex items-center gap-5 border-b border-zaika-batter/70 pb-3 text-sm font-medium tracking-wide text-zaika-batter transition-all hover:gap-8"
                        >
                            EXPLORE ZaikaAI
                            <span className="text-lg">↗</span>
                        </a>
                    </div>
                </div>

                {/* Small bottom detail */}
                <div className="absolute bottom-8 left-6 z-10 md:left-12">
                    <p className="font-display text-sm italic text-zaika-batter/60">
                        A little more flavour in everyday life.
                    </p>
                </div>

                <div className="absolute bottom-8 right-8 z-10 hidden md:block">
                    <p className="text-[10px] tracking-[0.25em] text-zaika-batter/60">
                        01 — THE BEGINNING
                    </p>
                </div>
            </section>

            {/* INTRODUCTION SECTION */}
            <section
                id="discover"
                className="flex min-h-[65vh] items-center bg-zaika-batter px-6 py-24 md:px-12"
            >
                <div className="mx-auto grid w-full max-w-7xl gap-12 md:grid-cols-2 md:items-center">
                    <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-zaika-caramel">
                            THE ZaikaAI EXPERIENCE
                        </p>

                        <h2 className="mt-6 font-display text-4xl leading-tight text-zaika-cocoa md:text-6xl">
                            There's always something wonderful to make.
                        </h2>
                    </div>

                    <div className="md:pl-16">
                        <p className="max-w-md text-base leading-8 text-zaika-cocoa/75">
                            From the ingredients you already own
                            to the dishes you've always wanted to try.
                            Let's make cooking a little more personal.
                        </p>

                        <a
                            href="#kitchen"
                            className="mt-8 inline-flex items-center gap-4 border-b border-zaika-wine pb-2 text-sm font-semibold tracking-wide text-zaika-wine transition-all hover:gap-7"
                        >
                            DISCOVER MORE
                            <span>↗</span>
                        </a>
                    </div>
                </div>
            </section>

            {/* INGREDIENT SEARCH SECTION */}
            <section
                id="kitchen"
                className="min-h-[65vh] bg-zaika-batter px-6 py-24 md:px-12"
            >
                <div className="mx-auto w-full max-w-7xl">
                    <p className="text-xs font-semibold uppercase tracking-[0.25em] text-zaika-caramel">
                        YOUR PERSONAL KITCHEN
                    </p>

                    <h2 className="mt-6 font-display text-4xl leading-tight text-zaika-cocoa md:text-6xl">
                        What's in your kitchen?
                    </h2>

                    <p className="mt-4 max-w-lg text-base leading-8 text-zaika-cocoa/75">
                        Tell us what ingredients you have. We'll help you
                        discover something delicious to make.
                    </p>

                    {/* Input and Add button */}
                    <div className="mt-10 flex max-w-xl flex-col gap-3 sm:flex-row">
                        <input
                            type="text"
                            placeholder="Enter an ingredient..."
                            value={ingredientInput}
                            onChange={(e) => setIngredientInput(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === "Enter") {
                                    addIngredient();
                                }
                            }}
                            className="w-full rounded-full border border-zaika-caramel/30 bg-white/60 px-6 py-4 text-zaika-cocoa outline-none transition-all placeholder:text-zaika-cocoa/40 focus:border-zaika-wine"
                        />

                        <button
                            type="button"
                            onClick={addIngredient}
                            className="rounded-full bg-zaika-wine px-8 py-4 text-sm font-medium text-zaika-batter transition-all hover:bg-zaika-cocoa"
                        >
                            Add ingredient +
                        </button>
                    </div>

                    {/* Ingredient list */}
                    <div className="mt-10">
                        {ingredients.length === 0 ? (
                            <p className="text-sm italic text-zaika-cocoa/60">
                                Your kitchen is empty. Add some ingredients!
                            </p>
                        ) : (
                            <div className="flex flex-wrap gap-3">
                                {ingredients.map((ingredient, index) => (
                                    <div
                                        key={index}
                                        className="flex items-center gap-3 rounded-full border border-zaika-caramel/30 bg-white/50 px-5 py-3 text-sm text-zaika-cocoa"
                                    >
                                        <span>{ingredient}</span>

                                        <button
                                            type="button"
                                            onClick={() => removeIngredient(ingredient)}
                                            aria-label={`Remove ${ingredient}`}
                                            className="text-zaika-caramel transition-colors hover:text-zaika-wine"
                                        >
                                            ×
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </section>
        </main>
    );
}

export default Home;
