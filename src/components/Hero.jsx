import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, MessageSquare, ShieldCheck, MapPin, Truck, Trees } from 'lucide-react';
import { BUSINESS_INFO } from '../data/woodData';

export default function Hero() {
  const whatsappMessage = encodeURIComponent("Hello Ayyappa WoodShop, I am interested in inquiring about timber for my project.");
  const whatsappUrl = `https://wa.me/91${BUSINESS_INFO.phoneNumbers[0].raw}?text=${whatsappMessage}`;

  // Custom cubic-bezier easing as requested: cubic-bezier(0.22, 1, 0.36, 1)
  const cinematicEase = [0.22, 1, 0.36, 1];

  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: (customDelay) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.75,
        delay: customDelay,
        ease: cinematicEase
      }
    })
  };

  return (
    <section id="hero" className="hero-section wood-texture-bg">
      <div className="container hero-container">
        {/* Left Column: Authentic Copy & CTAs */}
        <div className="hero-content">
          {/* Eyebrow badge (150ms delay) */}
          <motion.div 
            className="hero-location-badge"
            custom={0.15}
            initial="hidden"
            animate="visible"
            variants={itemVariants}
          >
            <MapPin size={16} className="badge-icon" />
            <span>Panaivilai, Colachel • PIN 629251</span>
          </motion.div>

          {/* Main Heading (300ms delay) */}
          <motion.h1 
            className="hero-title"
            custom={0.30}
            initial="hidden"
            animate="visible"
            variants={itemVariants}
          >
            <span style={{ display: 'block', fontSize: '0.9rem', color: '#D4AF37', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '0.4rem', fontWeight: 600 }}>
              Ayyappa Wood Shop • Panaivilai, Colachel
            </span>
            Quality Wood for <span className="text-gold-gradient">Every Craft.</span>
          </motion.h1>

          {/* Description Paragraph (450ms delay) */}
          <motion.p 
            className="hero-description"
            custom={0.45}
            initial="hidden"
            animate="visible"
            variants={itemVariants}
          >
            Welcome to <strong>Ayyappa Wood Shop</strong>, your trusted local timber supplier in Panaivilai, Colachel, Kanyakumari. We provide hand-selected <strong>Teak wood, Malaysian Vengai, Jackfruit wood, Naattu Vengai, Neem</strong> and custom timber for house construction, door frames, windows, and fine joinery.
          </motion.p>

          {/* CTA Buttons & Phone Strip (600ms delay) */}
          <motion.div
            custom={0.60}
            initial="hidden"
            animate="visible"
            variants={itemVariants}
          >
            <div className="hero-cta-group">
              <a href="#varieties" className="btn-primary">
                <span>Explore Wood Varieties</span>
                <ArrowRight size={18} />
              </a>
              <a 
                href={whatsappUrl}
                target="_blank" 
                rel="noopener noreferrer"
                className="btn-whatsapp"
              >
                <MessageSquare size={18} />
                <span>WhatsApp Inquiry</span>
              </a>
            </div>

            {/* Quick Direct Contacts */}
            <div className="hero-phone-strip">
              <span className="phone-strip-label">Direct Contact & Orders:</span>
              <div className="phone-strip-links">
                {BUSINESS_INFO.phoneNumbers.map((phone, idx) => (
                  <a key={idx} href={`tel:${phone.raw}`} className="phone-strip-number">
                    {phone.display}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Cinematic Featured Shop Image (Starts at 0ms with push-in) */}
        <motion.div 
          className="hero-media-wrapper"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.0, ease: cinematicEase }}
        >
          <div className="hero-image-frame cinematic-hero-frame">
            <img 
              src="/assets/WhatsApp Image 2026-09-11 at 10.31.52 AM.jpeg" 
              alt="Ayyappa WoodShop Timber Yard Log Stock in Panaivilai Colachel" 
              className="hero-featured-img cinematic-push-in-img" 
            />
            <div className="hero-image-overlay"></div>
            
            {/* Floating Trust Badge */}
            <div className="hero-floating-badge">
              <Trees className="floating-badge-icon" size={24} />
              <div>
                <span className="floating-badge-title">Quality Inspected</span>
                <span className="floating-badge-sub">Teak, Vengai, Jackfruit & Neem</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Hero Bottom Trust Bar (750ms delay) */}
      <motion.div 
        className="hero-trust-bar"
        custom={0.75}
        initial="hidden"
        animate="visible"
        variants={itemVariants}
      >
        <div className="container trust-bar-grid">
          <div className="trust-bar-item">
            <ShieldCheck size={20} className="trust-icon" />
            <div>
              <strong>Trusted Sourcing</strong>
              <p>Reliable local timber supplier</p>
            </div>
          </div>
          <div className="trust-bar-item">
            <Trees size={20} className="trust-icon" />
            <div>
              <strong>Multiple Varieties</strong>
              <p>Teak, Vengai, Jackfruit & Neem</p>
            </div>
          </div>
          <div className="trust-bar-item">
            <Truck size={20} className="trust-icon" />
            <div>
              <strong>Local Delivery</strong>
              <p>Serving 629251 & surrounding areas</p>
            </div>
          </div>
          <div className="trust-bar-item">
            <MapPin size={20} className="trust-icon" />
            <div>
              <strong>Reasonable Pricing</strong>
              <p>Direct yard rates for builders & owners</p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
