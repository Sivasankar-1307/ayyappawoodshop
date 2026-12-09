import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, MessageSquare, ShieldCheck, MapPin, Truck, Trees } from 'lucide-react';
import { BUSINESS_INFO } from '../data/woodData';

export default function Hero() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start']
  });
  const imageParallaxY = useTransform(scrollYProgress, [0, 1], ['0%', '6%']);

  const whatsappMessage = encodeURIComponent(
    'Hello Ayyappa WoodShop, I am interested in inquiring about timber for my project.'
  );
  const whatsappUrl = `https://wa.me/91${BUSINESS_INFO.phoneNumbers[0].raw}?text=${whatsappMessage}`;

  const editorialEase = [0.22, 1, 0.36, 1];

  const itemVariants = {
    hidden: { opacity: 0, y: 18 },
    visible: (customDelay) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        delay: customDelay,
        ease: editorialEase
      }
    })
  };

  return (
    <section id="hero" ref={heroRef} className="hero-section">
      <div className="container hero-container">
        {/* Left Column: Authentic Copy & CTAs */}
        <div className="hero-content">
          <motion.div
            className="hero-location-badge"
            custom={0.08}
            initial="hidden"
            animate="visible"
            variants={itemVariants}
          >
            <MapPin size={14} className="badge-icon" />
            <span>Panaivilai, Colachel • PIN 629251</span>
          </motion.div>

          <motion.h1
            className="hero-title"
            custom={0.18}
            initial="hidden"
            animate="visible"
            variants={itemVariants}
          >
            <span className="hero-title-kicker">
              Ayyappa Wood Shop • Panaivilai, Colachel
            </span>
            Quality Wood for <span className="text-editorial-accent">Every Craft.</span>
          </motion.h1>

          <motion.p
            className="hero-description"
            custom={0.28}
            initial="hidden"
            animate="visible"
            variants={itemVariants}
          >
            Welcome to <strong>Ayyappa Wood Shop</strong>, your trusted local timber supplier in Panaivilai, Colachel, Kanyakumari. We provide hand-selected <strong>Teak wood, Malaysian Vengai, Jackfruit wood, Naattu Vengai, Neem</strong> and custom timber for house construction, door frames, windows, and fine joinery.
          </motion.p>

          <motion.div
            custom={0.38}
            initial="hidden"
            animate="visible"
            variants={itemVariants}
          >
            <div className="hero-cta-group">
              <a href="#varieties" className="btn-primary">
                <span>Explore Wood Varieties</span>
                <ArrowRight size={17} />
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp"
              >
                <MessageSquare size={17} />
                <span>WhatsApp Inquiry</span>
              </a>
            </div>

            <div className="hero-phone-strip">
              <span className="phone-strip-label">Direct Contact &amp; Orders:</span>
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

        {/* Right Column: Natural Timber Yard Showcase */}
        <motion.div
          className="hero-media-wrapper"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.1, ease: editorialEase }}
        >
          <div className="hero-image-frame">
            <motion.img
              src="/assets/gallery_01.jpg"
              alt="Ayyappa WoodShop Timber Yard Log Stock in Panaivilai Colachel"
              className="hero-featured-img"
              style={{ y: imageParallaxY }}
            />
            <div className="hero-image-overlay" />

            <div className="hero-floating-badge">
              <Trees className="floating-badge-icon" size={20} />
              <div>
                <span className="floating-badge-title">Quality Inspected</span>
                <span className="floating-badge-sub">Teak, Vengai, Jackfruit &amp; Neem</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Hero Bottom Trust Bar */}
      <motion.div
        className="hero-trust-bar"
        custom={0.48}
        initial="hidden"
        animate="visible"
        variants={itemVariants}
      >
        <div className="container trust-bar-grid">
          <div className="trust-bar-item">
            <ShieldCheck size={19} className="trust-icon" />
            <div>
              <strong>Trusted Sourcing</strong>
              <p>Reliable local timber supplier</p>
            </div>
          </div>
          <div className="trust-bar-item">
            <Trees size={19} className="trust-icon" />
            <div>
              <strong>Multiple Varieties</strong>
              <p>Teak, Vengai, Jackfruit &amp; Neem</p>
            </div>
          </div>
          <div className="trust-bar-item">
            <Truck size={19} className="trust-icon" />
            <div>
              <strong>Local Delivery</strong>
              <p>Serving 629251 &amp; surrounding areas</p>
            </div>
          </div>
          <div className="trust-bar-item">
            <MapPin size={19} className="trust-icon" />
            <div>
              <strong>Reasonable Pricing</strong>
              <p>Direct yard rates for builders &amp; owners</p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
