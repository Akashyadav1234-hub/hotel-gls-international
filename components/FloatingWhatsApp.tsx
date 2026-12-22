import { buildWhatsAppUrl } from "@/lib/hotel-data";
import WhatsAppIcon from "./WhatsAppIcon";

export default function FloatingWhatsApp() {
  const href = buildWhatsAppUrl(
    "Hi, I would like to enquire about Hotel GLS International, Lucknow."
  );

  return (
    <div className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-50 group flex items-center gap-3">
      {/* Hover Tooltip */}
      <span
        role="tooltip"
        className="pointer-events-none hidden sm:inline-block whitespace-nowrap rounded-full bg-charcoal px-3.5 py-2 text-xs font-semibold text-white shadow-xl opacity-0 translate-x-2 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0"
      >
        Chat with us on WhatsApp for Enquiry
      </span>

      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp for Enquiry"
        className="whatsapp-float-pulse flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-white shadow-xl transition-transform duration-200 hover:bg-whatsapp-dark hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
      >
        <WhatsAppIcon className="h-7 w-7" />
      </a>
    </div>
  );
}
