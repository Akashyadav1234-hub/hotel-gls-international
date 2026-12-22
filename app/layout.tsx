import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Hotel GLS International | Luxury Boutique Hotel & Banquet Hall in Lucknow",
  description:
    "Hotel GLS International (4.5★ Google Rating) in Sushant Golf City, Lucknow near Ekana Cricket Stadium. 22 well-equipped deluxe rooms, 150-pax banquet hall, free parking, and in-house cafeteria.",
  keywords: [
    "Hotel GLS International",
    "Hotel in Sushant Golf City Lucknow",
    "Banquet Hall near Ekana Stadium",
    "Sultanpur Road Lucknow hotel",
    "Boutique hotel Lucknow",
  ],
  openGraph: {
    title: "Hotel GLS International — Stays & Celebrations in Lucknow",
    description:
      "4.5★ rated boutique hotel with 22 Deluxe Rooms, 150-Pax Banquet Hall & Free Parking near Ekana Cricket Stadium, Lucknow.",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/images/exterior1.jpg",
        width: 1200,
        height: 675,
        alt: "Hotel GLS International exterior at night in Lucknow",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${plusJakarta.variable}`}
    >
      <body className="min-h-screen bg-cream text-charcoal antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  );
}