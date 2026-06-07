import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingSocialRail from "@/components/layout/FloatingSocialRail";
import MobileBottomBar from "@/components/layout/MobileBottomBar";
import Hero from "@/components/sections/Hero";
import FeatureStrip from "@/components/sections/FeatureStrip";
import BookingCard from "@/components/sections/BookingCard";
import Services from "@/components/sections/Services";
import Gallery from "@/components/sections/Gallery";
import Testimonials from "@/components/sections/Testimonials";
import WhyUs from "@/components/sections/WhyUs";
import Location from "@/components/sections/Location";
import ContactCTA from "@/components/sections/ContactCTA";

export default function Home() {
  return (
    <>
      <Navbar />
      {/* pb on mobile so the sticky bottom bar never covers the footer */}
      <main className="flex-1 pb-16 md:pb-0">
        <Hero />
        <FeatureStrip />
        <BookingCard />
        <Services />
        <Gallery />
        <Testimonials />
        <WhyUs />
        <Location />
        <ContactCTA />
      </main>
      <Footer />
      <FloatingSocialRail />
      <MobileBottomBar />
    </>
  );
}
