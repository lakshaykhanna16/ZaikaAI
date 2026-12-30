import { Link } from 'react-router-dom'

function HomeIntroduction() {
    return (
        <section className="relative flex min-h-[65vh] items-center bg-zaika-batter px-6 py-24 md:px-12">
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
            <div className="absolute bottom-8 right-8">
                <p className="text-[10px] tracking-[0.25em] text-zaika-caramel/60">
                    02 — THE EXPERIENCE
                </p>
            </div>
        </section>
    )
}

export default HomeIntroduction
