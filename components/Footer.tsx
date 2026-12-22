import { MapPin, Phone, Clock, ExternalLink } from "lucide-react";
import {
  DISPLAY_PHONE,
  HOTEL_INFO,
  TEL_LINK,
  buildWhatsAppUrl,
} from "@/lib/hotel-data";
import WhatsAppIcon from "./WhatsAppIcon";

const QUICK_LINKS = [
  { href: "#home", label: "Home" },
  { href: "#gallery", label: "Gallery" },
  { href: "#spaces", label: "Spaces" },
  { href: "#amenities", label: "Amenities" },
  { href: "#nearby", label: "Nearby Landmarks" },
  { href: "#contact", label: "Contact" },
];

export default function Footer() {
  const whatsappUrl = buildWhatsAppUrl(
    "Hi, I have an enquiry for Hotel GLS International, Lucknow."
  );

  return (
    <footer id="contact" className="bg-charcoal text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          {/* Column 1: Brand & About */}
          <div>
            <a href="#home" className="inline-block">
              <span className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-white">
                Hotel <span className="text-gold-bright">GLS</span> International
              </span>
              <span className="block text-xs text-white/60 mt-1">
                {HOTEL_INFO.hindiName}
              </span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/75">
              A warm-gold boutique hotel and 150-guest banquet venue in Sushant
              Golf City, Lucknow — offering spotless stays and memorable
              celebrations.
            </p>
            <div className="mt-5">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-whatsapp px-4 py-2 text-xs font-semibold text-white transition hover:bg-whatsapp-dark"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Chat on WhatsApp
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-bright">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-white/75 transition-colors hover:text-gold-bright"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-bright">
              Contact Info
            </h3>
            <ul className="mt-4 space-y-3.5 text-sm text-white/80">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-bright" />
                <span>{HOTEL_INFO.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-gold-bright" />
                <a
                  href={TEL_LINK}
                  className="font-medium text-white transition hover:text-gold-bright"
                >
                  {DISPLAY_PHONE}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold-bright" />
                <span>
                  Check-in: <strong className="text-white">{HOTEL_INFO.checkIn}</strong>{" "}
                  | Check-out:{" "}
                  <strong className="text-white">{HOTEL_INFO.checkOut}</strong>
                </span>
              </li>
              <li className="pt-1">
                <a
                  href={HOTEL_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-gold-bright underline-offset-4 hover:underline"
                >
                  Open in Google Maps
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 border-t border-white/10 pt-6 text-center text-xs text-white/55">
          © 2026 Hotel GLS International. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
