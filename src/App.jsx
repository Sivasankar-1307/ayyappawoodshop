import React from 'react';
import Navbar from './components/Navbar';
import AnnouncementTicker from './components/AnnouncementTicker';
import Hero from './components/Hero';
import About from './components/About';
import WoodVarieties from './components/WoodVarieties';
import WhyChooseUs from './components/WhyChooseUs';
import Gallery from './components/Gallery';
import Reviews from './components/Reviews';
import DeliveryArea from './components/DeliveryArea';
import ContactCTA from './components/ContactCTA';
import FAQSection from './components/FAQSection';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import MobileBottomNav from './components/MobileBottomNav';

export default function App() {
  return (
    <div className="app-root">
      <Navbar />
      <AnnouncementTicker />
      <main>
        <Hero />
        <About />
        <WoodVarieties />
        <WhyChooseUs />
        <Gallery />
        <Reviews />
        <DeliveryArea />
        <ContactCTA />
        <FAQSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <MobileBottomNav />
    </div>
  );
}
