import { Link } from 'react-router-dom'

const steps = [
    {
        number: '01',
        title: 'Gather your ingredients',
        description: "Start with what's already in your kitchen. Tell ZaikaAI what you have.",
        image: '/images/step-ingredients.jpeg',
        alt: 'Fresh ingredients arranged on a kitchen counter'
    },
    {
        number: '02',
        title: 'Find your inspiration',
        description: 'Explore recipes that match your ingredients, cravings and preferences.',
        image: '/images/step-discover.jpeg',
        alt: 'A delicious meal being prepared'
    },
    {
        number: '03',
        title: 'Bring it to the table',
        description: "Choose a recipe, follow the instructions and enjoy what you've made.",
        image: '/images/step-cook.jpeg',
        alt: 'A beautifully plated homemade meal'
    }
]

function HowItWorks() {
    return (
        <section className="bg-[#84592B] px-6 py-24 md:px-12 md:py-32">

            <div className="mx-auto max-w-7xl">

                {/* Section heading */}
                <div className="mb-16 max-w-2xl">
                    <p className="text-xs font-semibold uppercase tracking-[0.25em] text-zaika-batter/60">
                        04 — FROM IDEA TO PLATE
                    </p>

                    <h2 className="mt-6 font-display text-4xl leading-tight text-zaika-batter md:text-6xl">
                        A little inspiration.
                        <br />
                        <span className="italic">A lot of flavour.</span>
                    </h2>

                    <p className="mt-6 max-w-lg text-sm leading-7 text-zaika-batter/65 md:text-base">
                        Good food doesn't have to start with a plan.
                        Sometimes, all you need is a few ingredients
                        and a little inspiration.
                    </p>
                </div>

                {/* Visual journey */}
                <div className="grid gap-10 md:grid-cols-3">

                    {steps.map((step) => (
                        <article key={step.number}>

                            {/* Image */}
                            <div className="group relative aspect-[4/5] overflow-hidden rounded-xl">
                                <img
                                    src={step.image}
                                    alt={step.alt}
                                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                                />

                                <span className="absolute left-5 top-5 font-display text-3xl italic text-white drop-shadow-lg">
                                    {step.number}
                                </span>
                            </div>

                            {/* Text */}
                            <div className="mt-7">
                                <h3 className="font-display text-2xl text-zaika-batter md:text-3xl">
                                    {step.title}
                                </h3>

                                <p className="mt-4 max-w-sm text-sm leading-7 text-zaika-batter/60">
                                    {step.description}
                                </p>
                            </div>

                        </article>
                    ))}

                </div>

                {/* Bottom link */}
                <div className="mt-20 flex flex-col justify-between gap-6 border-t border-zaika-batter/20 pt-8 sm:flex-row sm:items-center">

                    <p className="font-display text-lg italic text-zaika-batter/60">
                        Your kitchen. Your creativity. Your Zaika.
                    </p>

                    <Link
                        to="/discover"
                        className="inline-flex items-center gap-4 border-b border-zaika-batter/60 pb-2 text-xs font-semibold tracking-widest text-zaika-batter transition-all hover:gap-7"
                    >
                        START DISCOVERING
                        <span>↗</span>
                    </Link>

                </div>

            </div>

        </section>
    )
}

export default HowItWorks
