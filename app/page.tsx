import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import QuickInquiryStrip from "@/components/QuickInquiryStrip";
import GalleryLightbox from "@/components/GalleryLightbox";
import SpacesShowcase from "@/components/SpacesShowcase";
import AmenitiesGrid from "@/components/AmenitiesGrid";
import NearbyLandmarks from "@/components/NearbyLandmarks";
import TestimonialSection from "@/components/TestimonialSection";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <QuickInquiryStrip />
        <GalleryLightbox />
        <SpacesShowcase />
        <AmenitiesGrid />
        <NearbyLandmarks />
        <TestimonialSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
