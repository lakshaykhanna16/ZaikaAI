function DiscoverHero() {
    return (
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
    )
}

export default DiscoverHero
