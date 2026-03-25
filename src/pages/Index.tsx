import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import BookingWidget from '@/components/BookingWidget';
import ServicesSection from '@/components/ServicesSection';
import FeaturedSection from '@/components/FeaturedSection';
import TrustBar from '@/components/TrustBar';
import PartnersSection from '@/components/PartnersSection';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <BookingWidget />
      <ServicesSection />
      <FeaturedSection />
      <TrustBar />
      <PartnersSection />
      <Footer />
    </div>
  );
};

export default Index;
