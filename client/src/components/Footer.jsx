
const exploreLinks = [
  { label: "Home", href: "/" },
  { label: "Discover recipes", href: "/discover" },
];

const accountLinks = [
  { label: "My Kitchen", href: "/kitchen" },
  { label: "Saved recipes", href: "/saved" },
  { label: "Sign in", href: "/login" },
];

export default function Footer() {
  return (
    <footer className="bg-[#442D1C] px-6 pb-8 pt-16 text-[#F5EBDD] md:px-12 md:pt-20">
      <div className="mx-auto max-w-7xl">

        {/* Footer navigation */}
        <div className="grid gap-12 py-12 md:grid-cols-2 md:gap-8">

          <div>
            <a
              href="/"
              className="font-serif text-3xl tracking-wide text-[#E8D1A7]"
            >
              ZaikaAI<span className="text-[#9D9167]">.</span>
            </a>

            <p className="mt-4 max-w-xs text-sm leading-6 text-[#F5EBDD]/55">
              A little inspiration for everything you create in your kitchen.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8">
            <div>
              <h3 className="mb-5 text-xs uppercase tracking-[0.2em] text-[#E8D1A7]">
                Explore
              </h3>

              <ul className="space-y-3">
                {exploreLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-sm text-[#F5EBDD]/65 transition-colors hover:text-[#E8D1A7]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="mb-5 text-xs uppercase tracking-[0.2em] text-[#E8D1A7]">
                Your space
              </h3>

              <ul className="space-y-3">
                {accountLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-sm text-[#F5EBDD]/65 transition-colors hover:text-[#E8D1A7]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>

        {/* Bottom line */}
        <div className="flex flex-col gap-3 border-t border-[#F5EBDD]/20 pt-6 text-xs text-[#F5EBDD]/45 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} ZaikaAI. All rights reserved.</p>

          <p className="font-serif text-sm italic text-[#E8D1A7]/70">
            Made with flavour.
          </p>
        </div>

      </div>
    </footer>
  );
}
