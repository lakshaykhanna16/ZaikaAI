import { Link } from 'react-router-dom'

function Home() {
    return (
        <main>

            {/* HERO SECTION */}
            <section className="relative flex min-h-screen items-center overflow-hidden bg-zaika-wine">

                {/* Hero image */}
                <div className="absolute inset-y-0 right-0 w-full md:w-[58%]">
                    <img
                        src="/images/zaika-hero.jpeg"
                        alt="Beautifully presented food"
                        className="h-full w-full object-cover"
                    />

                    <div className="absolute inset-0 bg-gradient-to-r from-zaika-wine via-zaika-wine/30 to-transparent" />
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

                        <Link
                            to="/discover"
                            className="mt-10 inline-flex items-center gap-5 border-b border-zaika-batter/70 pb-3 text-sm font-medium tracking-wide text-zaika-batter transition-all hover:gap-8"
                        >
                            EXPLORE ZaikaAI
                            <span className="text-lg">↗</span>
                        </Link>
                    </div>
                </div>

                {/* Bottom details */}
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
            <section className="flex min-h-[65vh] items-center bg-zaika-batter px-6 py-24 md:px-12">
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

                        <Link
                            to="/discover"
                            className="mt-8 inline-flex items-center gap-4 border-b border-zaika-wine pb-2 text-sm font-semibold tracking-wide text-zaika-wine transition-all hover:gap-7"
                        >
                            DISCOVER MORE
                            <span>↗</span>
                        </Link>
                    </div>

                </div>
            </section>

        </main>
    )
}

export default Home
