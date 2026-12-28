
function Navbar() {
    return (
        <nav className="absolute left-0 top-0 z-20 w-full px-6 py-6 md:px-12">

            <div className="mx-auto flex max-w-7xl items-center justify-between">

                {/* Logo */}
                <a href="/" className="font-display text-3xl font-semibold tracking-tight text-zaika-batter">
                    zaika<span className="italic">ai</span>.
                </a>

                {/* Navigation */}
                <div className="hidden items-center gap-10 md:flex">

                    <a
                        href="/"
                        className="text-sm text-zaika-batter transition-colors hover:text-white"
                    >
                        Home
                    </a>

                    <a
                        href="/recipes"
                        className="text-sm text-zaika-batter/70 transition-colors hover:text-zaika-batter"
                    >
                        Discover
                    </a>

                    <a
                        href="/about"
                        className="text-sm text-zaika-batter/70 transition-colors hover:text-zaika-batter"
                    >
                        Our story
                    </a>

                </div>

                {/* Account */}
                <a
                    href="/account"
                    className="rounded-full border border-zaika-batter/50 px-5 py-2.5 text-xs font-medium tracking-wide text-zaika-batter transition-all hover:bg-zaika-batter hover:text-zaika-wine"
                >
                    SIGN IN
                </a>

            </div>

        </nav>
    )
}

export default Navbar
