import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, MessageSquare, Menu, X, ChevronRight } from 'lucide-react';
import { BUSINESS_INFO } from '../data/woodData';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent background scrolling when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'About Us', href: '#about' },
    { name: 'Wood Varieties', href: '#varieties' },
    { name: 'Why Us', href: '#why-us' },
    { name: 'Shop Gallery', href: '#gallery' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Delivery Area', href: '#delivery' },
    { name: 'Contact & Inquiry', href: '#contact' },
    { name: 'FAQ', href: '#faq' },
  ];

  const whatsappMessage = encodeURIComponent("Hello Ayyappa WoodShop, I would like to inquire about wood varieties and pricing.");
  const whatsappUrl = `https://wa.me/91${BUSINESS_INFO.phoneNumbers[0].raw}?text=${whatsappMessage}`;

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      const headerOffset = 85;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <header className={`navbar-header ${isScrolled ? 'navbar-scrolled' : ''}`}>
      <div className="container navbar-container">
        {/* Brand Logo & Title */}
        <a 
          href="#hero" 
          onClick={(e) => handleNavClick(e, '#hero')}
          className="navbar-brand" 
          aria-label="Ayyappa WoodShop Home"
        >
          <div className="logo-frame">
            <img 
              src="/assets/logo.jpeg" 
              alt="Ayyappa WoodShop Logo" 
              className="brand-logo-img" 
            />
          </div>
          <div className="brand-text">
            <span className="brand-name">AYYAPPA</span>
            <span className="brand-subtitle">WOODSHOP</span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="desktop-nav" aria-label="Main Navigation">
          <ul className="nav-list">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a 
                  href={link.href} 
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="nav-link"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Desktop Quick Icon Actions (ONLY Icons as requested) */}
        <div className="navbar-actions-desktop">
          <a 
            href={`tel:${BUSINESS_INFO.phoneNumbers[0].raw}`} 
            className="phone-icon-btn"
            title={`Call Ayyappa WoodShop: ${BUSINESS_INFO.phoneNumbers[0].display}`}
            aria-label={`Call Ayyappa WoodShop ${BUSINESS_INFO.phoneNumbers[0].display}`}
          >
            <Phone size={18} />
          </a>
          <a 
            href={whatsappUrl}
            target="_blank" 
            rel="noopener noreferrer"
            className="wa-icon-btn"
            title="Chat on WhatsApp"
            aria-label="WhatsApp Inquiry"
          >
            <MessageSquare size={18} />
          </a>
        </div>

        {/* Mobile Header Quick Actions & Hamburger Menu Trigger */}
        <div className="mobile-header-actions">
          <a 
            href={`tel:${BUSINESS_INFO.phoneNumbers[0].raw}`} 
            className="mobile-quick-call-icon"
            title={`Call Ayyappa WoodShop: ${BUSINESS_INFO.phoneNumbers[0].display}`}
            aria-label="Call Ayyappa WoodShop"
          >
            <Phone size={18} />
          </a>
          <a 
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mobile-quick-wa-icon"
            title="WhatsApp Inquiry"
            aria-label="WhatsApp Inquiry"
          >
            <MessageSquare size={18} />
          </a>

          <button 
            className="mobile-menu-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            className="mobile-drawer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setMobileMenuOpen(false)}
          >
            <motion.div 
              className="mobile-drawer"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mobile-drawer-header">
                <div className="mobile-brand">
                  <img src="/assets/logo.jpeg" alt="Ayyappa WoodShop" className="mobile-logo-img" />
                  <div>
                    <h3 className="mobile-brand-title">Ayyappa WoodShop</h3>
                    <p className="mobile-brand-sub">Panaivilai, Colachel • 629251</p>
                  </div>
                </div>
                <button 
                  className="mobile-close-btn"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close menu"
                >
                  <X size={24} />
                </button>
              </div>

              <ul className="mobile-nav-list">
                {navLinks.map((link) => (
                  <li key={link.name}>
                    <a 
                      href={link.href} 
                      className="mobile-nav-link"
                      onClick={(e) => handleNavClick(e, link.href)}
                    >
                      <span>{link.name}</span>
                      <ChevronRight size={18} className="link-arrow" />
                    </a>
                  </li>
                ))}
              </ul>

              <div className="mobile-drawer-footer">
                <a 
                  href={`tel:${BUSINESS_INFO.phoneNumbers[0].raw}`}
                  className="mobile-call-btn"
                >
                  <Phone size={18} />
                  <span>Call {BUSINESS_INFO.phoneNumbers[0].display}</span>
                </a>
                <a 
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mobile-wa-btn"
                >
                  <MessageSquare size={18} />
                  <span>WhatsApp Inquiry</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
