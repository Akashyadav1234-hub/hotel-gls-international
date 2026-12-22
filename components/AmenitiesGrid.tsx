import {
  Wifi,
  Wind,
  Car,
  Clock,
  ArrowUpDown,
  Zap,
  Cctv,
  Shirt,
  UtensilsCrossed,
  Sparkles,
  Briefcase,
  Flame,
  Accessibility,
  HeartPulse,
  type LucideIcon,
} from "lucide-react";
import { AMENITIES, type AmenityItem } from "@/lib/hotel-data";

const ICON_MAP: Record<AmenityItem["iconName"], LucideIcon> = {
  wifi: Wifi,
  wind: Wind,
  car: Car,
  clock: Clock,
  arrowUpDown: ArrowUpDown,
  zap: Zap,
  cctv: Cctv,
  shirt: Shirt,
  utensils: UtensilsCrossed,
  sparkles: Sparkles,
  briefcase: Briefcase,
  flame: Flame,
  accessibility: Accessibility,
  heartPulse: HeartPulse,
};

export default function AmenitiesGrid() {
  return (
    <section id="amenities" className="py-16 sm:py-24 bg-cream">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
            Guest Comforts
          </span>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-charcoal tracking-tight">
            Thoughtful Amenities
          </h2>
          <p className="mt-3 max-w-xl text-sm sm:text-base text-charcoal/70">
            Everything you need for a smooth, relaxing stay and effortless
            celebration in Lucknow.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 sm:gap-4">
          {AMENITIES.map((amenity) => {
            const Icon = ICON_MAP[amenity.iconName];
            return (
              <div
                key={amenity.id}
                className="group flex flex-col items-center justify-center rounded-2xl bg-white px-3 py-5 text-center border border-gold/15 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-gold/50 hover:shadow-md"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gold-soft text-gold transition-colors duration-200 group-hover:bg-gold group-hover:text-white">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <span className="mt-3 text-xs sm:text-[13px] font-semibold leading-snug text-charcoal">
                  {amenity.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
