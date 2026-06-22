import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AnnouncementBar from "@/components/sections/AnnouncementBar";
import HeroSection from "@/components/sections/HeroSection";
import MenuSection from "@/components/sections/MenuSection";
import WhyUsSection from "@/components/sections/WhyUsSection";
import ComboSection from "@/components/sections/ComboSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import DeliverySection from "@/components/sections/DeliverySection";
import GallerySection from "@/components/sections/GallerySection";
import OrderSection from "@/components/sections/OrderSection";
import ContactSection from "@/components/sections/ContactSection";

export default function HomePage() {
  return (
    <>
      {/* Announcement bar */}
      <AnnouncementBar />

      {/* Sticky navbar */}
      <Navbar />

      {/* Main content */}
      <main id="main-content" tabIndex={-1}>
        <HeroSection />
        <MenuSection />
        <WhyUsSection />
        <ComboSection />
        <TestimonialsSection />
        <DeliverySection />
        <GallerySection />
        <OrderSection />
        <ContactSection />
      </main>

      <Footer />
    </>
  );
}
