import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import Navbar from './components/Navbar';
import AnnouncementTicker from './components/AnnouncementTicker';
import Hero from './components/Hero';
import About from './components/About';
import WoodVarieties from './components/WoodVarieties';
import WhyChooseUs from './components/WhyChooseUs';
import Gallery from './components/Gallery';
import ContactCTA from './components/ContactCTA';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import MobileBottomNav from './components/MobileBottomNav';

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="app-root">
      <motion.div className="scroll-progress-bar" style={{ scaleX }} aria-hidden="true" />
      <Navbar />
      <AnnouncementTicker />
      <main>
        <Hero />
        <About />
        <WoodVarieties />
        <WhyChooseUs />
        <Gallery />
        <ContactCTA />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <MobileBottomNav />
    </div>
  );
}
