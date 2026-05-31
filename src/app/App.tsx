import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import GallerySection from '../components/GallerySection';
import MissionSection from '../components/MissionSection';
import ServicesSection from '../components/ServicesSection';
import FAQSection from '../components/FAQSection';
import TestimonialSection from '../components/TestimonialSection';
import ContactSection from '../components/ContactSection';
import Footer from '../components/Footer';
import { useGsapEffects } from '../hooks/useGsapEffects';

export default function App() {
  useGsapEffects();

  return (
    <div className="bg-white text-[rgb(96,_96,_96)] text-[16px] leading-[25.6px]" style={{ fontFamily: 'Roboto, sans-serif' }}>
      <Header />
      <main>
        <HeroSection />
        <GallerySection />
        <MissionSection />
        <ServicesSection />
        <div className="pt-[90px]"></div>
        <FAQSection />
        <TestimonialSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
