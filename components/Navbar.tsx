"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { HOTEL_INFO, buildWhatsAppUrl } from "@/lib/hotel-data";
import WhatsAppIcon from "./WhatsAppIcon";

const NAV_LINKS = [
  { href: "#home", label: "Home" },
  { href: "#spaces", label: "Spaces" },
  { href: "#gallery", label: "Gallery" },
  { href: "#amenities", label: "Amenities" },
  { href: "#nearby", label: "Nearby" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const whatsappHref = buildWhatsAppUrl(
    "Hi, I would like to enquire about Hotel GLS International, Lucknow."
  );

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-[0_2px_20px_rgba(26,26,26,0.08)] border-b border-gold/15"
          : "bg-gradient-to-b from-charcoal/80 via-charcoal/45 to-transparent"
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand Logo Text */}
        <a
          href="#home"
          className="group flex flex-col leading-none shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded"
        >
          <span
            className={`font-serif text-base sm:text-lg lg:text-2xl font-bold tracking-tight whitespace-nowrap transition-colors ${
              scrolled ? "text-charcoal" : "text-white"
            }`}
          >
            Hotel <span className="text-gold-bright">GLS</span> International
          </span>
          <span
            className={`text-[10px] font-medium uppercase tracking-[0.22em] transition-colors mt-0.5 ${
              scrolled ? "text-charcoal/60" : "text-white/75"
            }`}
          >
            Lucknow
          </span>
        </a>

        {/* Desktop Anchor Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-4 lg:gap-7"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-sm font-medium tracking-wide transition-colors hover:text-gold ${
                scrolled ? "text-charcoal/85" : "text-white/90"
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right Actions: WhatsApp Icon + Mobile Menu */}
        <div className="flex items-center gap-3">
          <div className="relative group">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-whatsapp text-white shadow-md transition-all duration-200 hover:bg-whatsapp-dark hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              <WhatsAppIcon className="h-5 w-5" />
            </a>
            <span
              role="tooltip"
              className="pointer-events-none absolute right-0 top-12 whitespace-nowrap rounded-lg bg-charcoal px-3 py-1.5 text-xs font-medium text-white opacity-0 shadow-lg transition-all duration-200 group-hover:opacity-100 group-hover:translate-y-0 -translate-y-1 hidden sm:block"
            >
              Chat on WhatsApp
            </span>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className={`md:hidden flex h-10 w-10 items-center justify-center rounded-full transition-colors ${
              scrolled
                ? "text-charcoal hover:bg-cream-dark"
                : "text-white hover:bg-white/15"
            }`}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden bg-white border-t border-gold/15 shadow-xl"
        >
          <div className="mx-auto max-w-7xl px-4 py-4 flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-charcoal hover:bg-cream hover:text-gold transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-2 mt-2 border-t border-cream-dark">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-full bg-whatsapp px-4 py-2.5 text-sm font-semibold text-white hover:bg-whatsapp-dark transition-colors"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Chat on WhatsApp — {HOTEL_INFO.name}
              </a>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
