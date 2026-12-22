import { MapPin, Navigation, ShoppingBag, TrainFront } from "lucide-react";
import { HOTEL_INFO, NEARBY_LANDMARKS } from "@/lib/hotel-data";

export default function NearbyLandmarks() {
  return (
    <section id="nearby" className="py-16 sm:py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
            Prime Location
          </span>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-charcoal tracking-tight">
            Nearby Landmarks
          </h2>
          <p className="mt-3 max-w-2xl text-sm sm:text-base text-charcoal/70">
            Ideally situated on Sultanpur Road in Sushant Golf City with quick
            access to Lucknow&apos;s top stadiums, hospitals, parks, and
            transit hubs.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {NEARBY_LANDMARKS.map((item) => (
            <div
              key={item.id}
              className="flex items-start justify-between gap-4 rounded-2xl bg-cream p-5 border border-gold/15 transition-all duration-200 hover:border-gold/50 hover:shadow-sm"
            >
              <div className="flex items-start gap-3.5">
                <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-gold shadow-xs border border-gold/20">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-gold-deep">
                    {item.category}
                  </span>
                  <h3 className="mt-0.5 text-base font-bold text-charcoal">
                    {item.name}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-charcoal/70">
                    {item.distance}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Highlighted Connectivity Strip */}
        <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-2xl bg-charcoal px-5 py-5 sm:px-6 text-white">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-x-6 text-sm text-left w-full sm:w-auto">
            <span className="flex items-start sm:items-center gap-2.5 font-medium text-white/90">
              <ShoppingBag className="mt-0.5 sm:mt-0 h-4 w-4 shrink-0 text-gold-bright" />
              <span>
                Easy access to{" "}
                <strong className="text-white">Lulu Mall Lucknow</strong>
              </span>
            </span>
            <span className="flex items-start sm:items-center gap-2.5 font-medium text-white/90">
              <TrainFront className="mt-0.5 sm:mt-0 h-4 w-4 shrink-0 text-gold-bright" />
              <span>
                Convenient to{" "}
                <strong className="text-white">
                  Gomti Nagar Railway Station
                </strong>
              </span>
            </span>
          </div>

          <a
            href={HOTEL_INFO.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full sm:w-auto shrink-0 items-center justify-center gap-2 rounded-full bg-gold px-5 py-2.5 text-xs sm:text-sm font-semibold text-white transition hover:bg-gold-bright"
          >
            <Navigation className="h-4 w-4" />
            Get Directions
          </a>
        </div>
      </div>
    </section>
  );
}
