import { NavLink, Link, useLocation } from 'react-router-dom'

function Navbar() {
    const { pathname } = useLocation()
    const isDiscoverPage = pathname === '/discover'
    const isRecipeDetails = /^\/recipes\/[^/]+$/.test(pathname)

    const linkStyle = ({ isActive }) =>
        `text-sm transition-colors ${
            isActive
                ? 'text-zaika-batter'
                : 'text-zaika-batter/65 hover:text-white'
        }`

    return (
        <nav
            className={`absolute left-0 top-0 z-30 w-full px-6 py-6 md:px-12 ${
                isDiscoverPage
                    ? 'bg-zaika-wine backdrop-blur-md'
                    : isRecipeDetails
                      ? 'border-b border-white/10 bg-[#22160F]/75 backdrop-blur-md'
                      : ''
            }`}
        >
            <div className="mx-auto flex max-w-7xl items-center justify-between">

                {/* Logo */}
                <Link
                    to="/"
                    className="font-display text-3xl font-semibold tracking-tight text-zaika-batter"
                >
                    zaika<span className="italic">ai</span>.
                </Link>

                {/* Navigation */}
                <div className="hidden items-center gap-8 md:flex">
                    <NavLink to="/" end className={linkStyle}>
                        Home
                    </NavLink>

                    <NavLink to="/discover" className={linkStyle}>
                        Discover
                    </NavLink>

                    <NavLink to="/planner" className={linkStyle}>
                        Planner
                    </NavLink>

                    <NavLink to="/dashboard" className={linkStyle}>
                        Dashboard
                    </NavLink>
                </div>

                {/* Account */}
                <Link
                    to="/login"
                    className="rounded-full border border-zaika-batter/50 px-5 py-2.5 text-xs font-medium tracking-wide text-zaika-batter transition-all hover:bg-zaika-batter hover:text-zaika-wine"
                >
                    SIGN IN
                </Link>
            </div>
        </nav>
    )
}

export default Navbar
