const collageImages = [
  {
    image: "/images/zaika-collage-main.jpeg",
    alt: "A beautifully prepared meal",
    className: "col-span-2 row-span-2",
  },
  {
    image: "/images/zaika-collage-detail-1.jpeg",
    alt: "Fresh ingredients ready to cook",
    className: "col-span-1 row-span-1",
  },
  {
    image: "/images/zaika-collage-detail-2.jpeg",
    alt: "A delicious dish served at the table",
    className: "col-span-1 row-span-1",
  },
];

export default function ClosingSection() {
  return (
    <section className="overflow-hidden bg-[#F5EBDD] px-6 py-20 md:px-12 md:py-28">
      <div className="mx-auto max-w-7xl">

        <div className="mb-12 flex flex-col items-start justify-between gap-6 md:mb-16 md:flex-row md:items-end">
          <div>
            <p className="mb-5 text-xs font-medium uppercase tracking-[0.25em] text-[#84592B]">
              Gather around
            </p>

            <h2 className="max-w-3xl font-serif text-5xl leading-[1.08] tracking-tight text-[#442D1C] md:text-7xl">
              Make room for
              <br />
              something delicious.
            </h2>
          </div>

          <div className="max-w-xs">
            <p className="mb-5 text-sm leading-7 text-[#442D1C]/70">
              Your next favourite meal might be closer than you think.
              Let's find it together.
            </p>

            <a
              href="/discover"
              className="inline-flex items-center gap-3 border-b border-[#84592B] pb-2 text-sm font-medium text-[#442D1C] transition-all hover:gap-5"
            >
              Explore recipes
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        {/* Asymmetric food collage */}
        <div className="grid h-[420px] grid-cols-3 grid-rows-2 gap-3 md:h-[600px] md:gap-5">
          {collageImages.map((item) => (
            <div
              key={item.image}
              className={`group relative overflow-hidden ${item.className}`}
            >
              <img
                src={item.image}
                alt={item.alt}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          ))}
        </div>

        <div className="mt-8 flex items-center justify-between border-t border-[#442D1C]/15 pt-5">
          <span className="text-xs uppercase tracking-[0.2em] text-[#442D1C]/60">
            Cook something memorable
          </span>

          <span className="font-serif text-lg italic text-[#84592B]">
            With love, ZaikaAI.
          </span>
        </div>

        <div className="mt-8 text-right">
          <p className="text-[10px] tracking-[0.2em] text-[#442D1C]/60">
            05 — A SEAT AT YOUR TABLE
          </p>
        </div>

      </div>
    </section>
  );
}
