import { SPACES_SHOWCASE } from "@/lib/hotel-data";

export default function SpacesShowcase() {
  return (
    <section id="spaces" className="py-16 sm:py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
            Our Spaces
          </span>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-charcoal tracking-tight">
            Designed for Comfort &amp; Celebrations
          </h2>
          <p className="mt-3 max-w-xl text-sm sm:text-base text-charcoal/70">
            From cozy deluxe stays to grand 150-guest gatherings, every space is
            paired with warm hospitality and an in-house cafeteria.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-3">
          {SPACES_SHOWCASE.map((space) => (
            <article
              key={space.id}
              className="group flex flex-col overflow-hidden rounded-2xl bg-cream border border-gold/15 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(26,26,26,0.09)]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-charcoal/10">
                <img
                  src={space.image}
                  alt={space.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-charcoal/45 via-transparent to-transparent"
                />
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-charcoal">
                  {space.title}
                </h3>
                <p className="mt-2 text-sm text-charcoal/75 leading-relaxed">
                  {space.subtitle}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {space.highlights.map((chip) => (
                    <span
                      key={chip}
                      className="rounded-full bg-gold-soft px-3 py-1 text-xs font-medium text-gold-deep"
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
