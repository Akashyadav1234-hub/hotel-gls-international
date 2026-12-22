"use client";

import { useState, type FormEvent } from "react";
import { CalendarDays, Users, Sparkles, ArrowUpRight } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/hotel-data";

const SERVICE_OPTIONS = [
  "Room Stay",
  "Banquet Hall (150 Pax)",
];

const GUEST_OPTIONS = [
  "1–2 Guests",
  "3–4 Guests",
  "5–10 Guests",
  "20–50 Guests",
  "50–100 Guests",
  "100–150 Guests",
];

export default function QuickInquiryStrip() {
  const [serviceType, setServiceType] = useState(SERVICE_OPTIONS[0]);
  const [date, setDate] = useState("");
  const [guests, setGuests] = useState(GUEST_OPTIONS[0]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formattedDate = date
      ? new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
          day: "numeric",
          month: "short",
          year: "numeric",
        })
      : "my preferred dates";

    const message = `Hi, I want to enquire for ${serviceType} on ${formattedDate} for ${guests} at Hotel GLS International.`;
    window.open(buildWhatsAppUrl(message), "_blank", "noopener,noreferrer");
  };

  return (
    <section
      aria-label="Quick Availability Enquiry"
      className="relative z-20 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 -mt-8 sm:-mt-10"
    >
      <form
        onSubmit={handleSubmit}
        className="rounded-2xl bg-white p-4 sm:p-6 shadow-[0_18px_50px_rgba(26,26,26,0.12)] border border-gold/20"
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_0.9fr_auto] lg:items-end">
          {/* Service Type */}
          <label className="flex flex-col gap-1.5">
            <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-charcoal/70">
              <Sparkles className="h-3.5 w-3.5 text-gold" />
              Service Type
            </span>
            <select
              value={serviceType}
              onChange={(e) => setServiceType(e.target.value)}
              className="h-12 w-full rounded-xl border border-cream-dark bg-cream px-3.5 text-sm font-medium text-charcoal focus:border-gold focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold/25 transition"
            >
              {SERVICE_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </label>

          {/* Check-in / Event Date */}
          <label className="flex flex-col gap-1.5">
            <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-charcoal/70">
              <CalendarDays className="h-3.5 w-3.5 text-gold" />
              Check-in / Event Date
            </span>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="h-12 w-full rounded-xl border border-cream-dark bg-cream px-3.5 text-sm font-medium text-charcoal focus:border-gold focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold/25 transition"
            />
          </label>

          {/* Guests */}
          <label className="flex flex-col gap-1.5">
            <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-charcoal/70">
              <Users className="h-3.5 w-3.5 text-gold" />
              Number of Guests
            </span>
            <select
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
              className="h-12 w-full rounded-xl border border-cream-dark bg-cream px-3.5 text-sm font-medium text-charcoal focus:border-gold focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold/25 transition"
            >
              {GUEST_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </label>

          {/* Submit Button */}
          <button
            type="submit"
            className="inline-flex h-12 w-full lg:w-auto items-center justify-center gap-2 rounded-xl bg-gold px-6 text-sm font-semibold text-white shadow-md shadow-gold/25 transition-all duration-200 hover:bg-gold-bright hover:-translate-y-0.5 cursor-pointer whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-charcoal"
          >
            Check Availability
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>
      </form>
    </section>
  );
}
