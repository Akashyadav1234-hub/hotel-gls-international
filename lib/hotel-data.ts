export const WHATSAPP_NUMBER = "918840560198";
export const DISPLAY_PHONE = "+91 88405 60198";
export const TEL_LINK = "tel:+918840560198";

export const HOTEL_INFO = {
  name: "Hotel GLS International",
  hindiName: "होटल जीएलएस इंटरनेशनल",
  shortBrand: "GLS International",
  rating: "4.5",
  reviewCount: 57,
  address:
    "Sultanpur Rd, Sushant Golf City, Bagiamau, Ahmamau, Lucknow, Uttar Pradesh 226030",
  checkIn: "2:00 PM",
  checkOut: "12:00 PM",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Hotel+GLS+International+Sushant+Golf+City+Sultanpur+Rd+Lucknow+226030",
} as const;

export function buildWhatsAppUrl(message?: string): string {
  const base = `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}`;
  if (!message) return base;
  return `${base}&text=${encodeURIComponent(message)}`;
}

export type GalleryCategory = "all" | "exterior" | "banquet" | "rooms";

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  title: string;
  category: Exclude<GalleryCategory, "all">;
  categoryLabel: string;
}

export interface HeroSlide {
  src: string;
  alt: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    src: "/images/exterior1.jpg",
    alt: "Hotel GLS International lit-up night exterior facade in Sushant Golf City, Lucknow",
  },
  {
    src: "/images/exterior5.png",
    alt: "Hotel GLS International daytime front facade on Sultanpur Road, Lucknow",
  },
  {
    src: "/images/exterior2.jpg",
    alt: "Hotel GLS International grand entrance view in Lucknow",
  },
];

export const GALLERY_CATEGORIES: { id: GalleryCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "exterior", label: "Exterior & Reception" },
  { id: "banquet", label: "Banquet Hall" },
  { id: "rooms", label: "Rooms" },
];

export const GALLERY_IMAGES: GalleryImage[] = [
  {
    id: "ext-1",
    src: "/images/exterior1.jpg",
    alt: "Lit-up exterior facade of Hotel GLS International in Lucknow",
    title: "Hotel Exterior & Facade",
    category: "exterior",
    categoryLabel: "Exterior & Reception",
  },
  {
    id: "ext-5",
    src: "/images/exterior5.png",
    alt: "Daytime front view of Hotel GLS International on Sultanpur Road",
    title: "Daytime Front View",
    category: "exterior",
    categoryLabel: "Exterior & Reception",
  },
  {
    id: "rec-1",
    src: "/images/reception1.jpg",
    alt: "Hotel GLS International reception desk",
    title: "Reception Desk",
    category: "exterior",
    categoryLabel: "Exterior & Reception",
  },
  {
    id: "rec-3",
    src: "/images/reception3.jpg",
    alt: "Hotel GLS International welcome lounge seating area",
    title: "Welcome Lounge",
    category: "exterior",
    categoryLabel: "Exterior & Reception",
  },
  {
    id: "int-1",
    src: "/images/interior1.png",
    alt: "Clean guest corridor and elevator area at Hotel GLS International",
    title: "Guest Corridor & Elevator",
    category: "exterior",
    categoryLabel: "Exterior & Reception",
  },
  {
    id: "banq-2",
    src: "/images/banquethall2.png",
    alt: "Spacious 150-guest indoor Banquet Hall at Hotel GLS International",
    title: "Banquet Hall (150 Pax)",
    category: "banquet",
    categoryLabel: "Banquet Hall",
  },
  {
    id: "room-1",
    src: "/images/room1.jpg",
    alt: "Well-equipped guest room at Hotel GLS International",
    title: "Well-Equipped Guest Room",
    category: "rooms",
    categoryLabel: "Rooms",
  },
];

export const ROOM_LIGHTBOX_IMAGES: GalleryImage[] = [
  GALLERY_IMAGES[6],
  {
    id: "room-2",
    src: "/images/room2.jpg",
    alt: "Executive Suite at Hotel GLS International",
    title: "Executive Suite",
    category: "rooms",
    categoryLabel: "Rooms",
  },
  {
    id: "room-3",
    src: "/images/room3.jpg",
    alt: "Air-conditioned guest bedroom at Hotel GLS International",
    title: "Comfort Deluxe Room",
    category: "rooms",
    categoryLabel: "Rooms",
  },
  {
    id: "room-4",
    src: "/images/room4.jpeg",
    alt: "Spacious Family Room at Hotel GLS International",
    title: "Family Room",
    category: "rooms",
    categoryLabel: "Rooms",
  },
  {
    id: "room-5",
    src: "/images/room5.jpeg",
    alt: "Comfort Twin Room at Hotel GLS International",
    title: "Comfort Twin Room",
    category: "rooms",
    categoryLabel: "Rooms",
  },
];

export interface SpaceCard {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  alt: string;
  highlights: string[];
  whatsappMessage: string;
}

export const SPACES_SHOWCASE: SpaceCard[] = [
  {
    id: "grand-entrance-parking",
    title: "Grand Entrance & Free Parking",
    subtitle:
      "Welcoming decorated entrance with spacious free on-site parking for stay and event guests.",
    image: "/images/exterior2.jpg",
    alt: "Grand entrance facade and free parking at Hotel GLS International",
    highlights: ["Grand Entrance", "Evening Lighting", "Free Parking"],
    whatsappMessage:
      "Hi, I would like to enquire about Hotel GLS International & parking details for my visit.",
  },
  {
    id: "banquet-hall",
    title: "Banquet Hall (150 Pax)",
    subtitle: "Weddings, receptions, corporate events with AC & power backup",
    image: "/images/banquethall2.png",
    alt: "Grand indoor banquet hall for up to 150 guests",
    highlights: ["Up to 150 Guests", "Fully Air-Conditioned", "Power Backup"],
    whatsappMessage:
      "Hi, I would like to enquire about booking the Banquet Hall (150 Pax) at Hotel GLS International, Lucknow.",
  },
  {
    id: "deluxe-rooms",
    title: "Deluxe Rooms (22 Rooms)",
    subtitle: "AC, Free Wi-Fi, attached bath, spotless comfort & room service",
    image: "/images/room1.jpg",
    alt: "Well-equipped deluxe room at Hotel GLS International",
    highlights: ["22 Rooms", "Free High-Speed Wi-Fi", "Room Service"],
    whatsappMessage:
      "Hi, I would like to enquire about room availability and rates for a stay at Hotel GLS International, Lucknow.",
  },
];

export interface AmenityItem {
  id: string;
  label: string;
  iconName:
    | "wifi"
    | "wind"
    | "car"
    | "clock"
    | "arrowUpDown"
    | "zap"
    | "cctv"
    | "shirt"
    | "utensils"
    | "sparkles"
    | "briefcase"
    | "flame"
    | "accessibility"
    | "heartPulse";
}

export const AMENITIES: AmenityItem[] = [
  { id: "wifi", label: "Free Wi-Fi", iconName: "wifi" },
  { id: "ac", label: "Air Conditioning", iconName: "wind" },
  { id: "parking", label: "Free Parking", iconName: "car" },
  { id: "desk", label: "24×7 Reception", iconName: "clock" },
  { id: "lift", label: "Elevator / Lift", iconName: "arrowUpDown" },
  { id: "power", label: "Power Backup", iconName: "zap" },
  { id: "cctv", label: "CCTV Security", iconName: "cctv" },
  { id: "laundry", label: "Laundry Service", iconName: "shirt" },
  { id: "room-service", label: "Room Service", iconName: "utensils" },
  { id: "housekeeping", label: "Daily Housekeeping", iconName: "sparkles" },
  { id: "business", label: "Business Centre", iconName: "briefcase" },
  { id: "fire", label: "Fire Extinguishers", iconName: "flame" },
  { id: "wheelchair", label: "Wheelchair Accessible", iconName: "accessibility" },
  { id: "first-aid", label: "First-Aid Services", iconName: "heartPulse" },
];

export interface LandmarkItem {
  id: string;
  name: string;
  distance: string;
  category: string;
}

export const NEARBY_LANDMARKS: LandmarkItem[] = [
  {
    id: "ekana",
    name: "Ekana Cricket Stadium",
    distance: "1.8 km / 4 km drive",
    category: "Sports Venue",
  },
  {
    id: "medanta",
    name: "Medanta Super Speciality Hospital",
    distance: "4.9 km",
    category: "Healthcare",
  },
  {
    id: "janeshwar",
    name: "Janeshwar Mishra Park",
    distance: "5.1 km",
    category: "Park & Leisure",
  },
  {
    id: "ambedkar",
    name: "Ambedkar Park Lucknow",
    distance: "6.9 km",
    category: "Landmark",
  },
  {
    id: "martiniere",
    name: "La Martiniere College",
    distance: "7.0 km",
    category: "Heritage",
  },
  {
    id: "city-center",
    name: "City Center",
    distance: "9.2 km",
    category: "Transit & Hub",
  },
];

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  rating: number;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "manish-yadav",
    quote:
      "I recently stayed at Hotel GLS International on Sultanpur Road, Lucknow and it was a very nice experience. The service was exceptional, with attentive staff who were always ready to help. The cleanliness and ambience of the hotel was impressive, creating a comfortable and inviting atmosphere. The location is also amazing—best malls (Lulu, Phoenix Palassio), Ekana Stadium and so many exciting places are nearby. Overall, I highly recommend this hotel for anyone visiting Lucknow!",
    author: "Manish Yadav",
    role: "Google Review",
    rating: 5,
  },
  {
    id: "ashish-shukla",
    quote:
      "I was there to attend a wedding reception. Food was really good and delicious. The hall of the UGF is enough to hold a function of 100–150 persons.",
    author: "Ashish Shukla",
    role: "Local Guide on Google",
    rating: 4,
  },
  {
    id: "amanpreet-kaur",
    quote:
      "I had an amazing stay at this hotel! The rooms were spotless, spacious, and beautifully maintained. The staff was extremely polite, helpful, and always greeted me with a smile.",
    author: "Amanpreet Kaur",
    role: "Couple Traveller",
    rating: 4,
  },
];
