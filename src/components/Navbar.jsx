import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, MessageSquare, Menu, X, ChevronRight } from 'lucide-react';
import { BUSINESS_INFO } from '../data/woodData';

const NAV_LINKS = [
  { name: 'Home', href: '#hero' },
  { name: 'About Us', href: '#about' },
  { name: 'Wood Varieties', href: '#varieties' },
  { name: 'Why Us', href: '#why-us' },
  { name: 'Shop Gallery', href: '#gallery' },
  { name: 'Contact & Inquiry', href: '#contact' }
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('#hero');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);

      const scrollMarker = window.scrollY + 140;
      for (let i = NAV_LINKS.length - 1; i >= 0; i--) {
        const sectionEl = document.querySelector(NAV_LINKS[i].href);
        if (sectionEl && sectionEl.offsetTop <= scrollMarker) {
          setActiveSection(NAV_LINKS[i].href);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };

    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  const whatsappMessage = encodeURIComponent(
    'Hello Ayyappa WoodShop, I would like to inquire about wood varieties and pricing.'
  );
  const whatsappUrl = `https://wa.me/91${BUSINESS_INFO.phoneNumbers[0].raw}?text=${whatsappMessage}`;

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    setActiveSection(href);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      const headerOffset = 80;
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
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href;
              return (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className={`nav-link ${isActive ? 'active' : ''}`}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    {link.name}
                    {isActive && (
                      <motion.span
                        layoutId="activeNavUnderline"
                        className="nav-link-underline"
                        transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Desktop Quick Icon Actions */}
        <div className="navbar-actions-desktop">
          <a
            href={`tel:${BUSINESS_INFO.phoneNumbers[0].raw}`}
            className="phone-icon-btn"
            title={`Call Ayyappa WoodShop: ${BUSINESS_INFO.phoneNumbers[0].display}`}
            aria-label={`Call Ayyappa WoodShop ${BUSINESS_INFO.phoneNumbers[0].display}`}
          >
            <Phone size={16} />
          </a>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="wa-icon-btn"
            title="Chat on WhatsApp"
            aria-label="WhatsApp Inquiry"
          >
            <MessageSquare size={16} />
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
            <Phone size={16} />
          </a>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mobile-quick-wa-icon"
            title="WhatsApp Inquiry"
            aria-label="WhatsApp Inquiry"
          >
            <MessageSquare size={16} />
          </a>

          <button
            className="mobile-menu-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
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
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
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
                  <X size={18} />
                </button>
              </div>

              <ul className="mobile-nav-list">
                {NAV_LINKS.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="mobile-nav-link"
                      onClick={(e) => handleNavClick(e, link.href)}
                    >
                      <span>{link.name}</span>
                      <ChevronRight size={16} className="link-arrow" />
                    </a>
                  </li>
                ))}
              </ul>

              <div className="mobile-drawer-footer">
                <a
                  href={`tel:${BUSINESS_INFO.phoneNumbers[0].raw}`}
                  className="mobile-call-btn"
                >
                  <Phone size={16} />
                  <span>Call {BUSINESS_INFO.phoneNumbers[0].display}</span>
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mobile-wa-btn"
                >
                  <MessageSquare size={16} />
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
