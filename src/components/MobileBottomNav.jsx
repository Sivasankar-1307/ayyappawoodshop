import React from 'react';
import { Phone, MessageSquare, Send } from 'lucide-react';
import { BUSINESS_INFO } from '../data/woodData';

export default function MobileBottomNav() {
  const whatsappMessage = encodeURIComponent("Hello Ayyappa WoodShop, I would like to inquire about your wood varieties and pricing.");
  const whatsappUrl = `https://wa.me/91${BUSINESS_INFO.phoneNumbers[0].raw}?text=${whatsappMessage}`;

  const handleEnquireClick = (e) => {
    e.preventDefault();
    const contactSection = document.querySelector('#contact');
    if (contactSection) {
      const headerOffset = 80;
      const elementPosition = contactSection.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="mobile-bottom-nav-bar" role="navigation" aria-label="Mobile Quick Actions">
      <div className="mobile-bottom-nav-grid">
        {/* 1. Call Now CTA */}
        <a 
          href={`tel:${BUSINESS_INFO.phoneNumbers[0].raw}`}
          className="mobile-bottom-btn call-btn"
          aria-label="Call Now"
        >
          <Phone size={18} />
          <span>Call Now</span>
        </a>

        {/* 2. WhatsApp CTA */}
        <a 
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mobile-bottom-btn whatsapp-btn"
          aria-label="WhatsApp Chat"
        >
          <MessageSquare size={18} />
          <span>WhatsApp</span>
        </a>

        {/* 3. Enquire Now CTA (redirects to inquiry form) */}
        <a 
          href="#contact"
          onClick={handleEnquireClick}
          className="mobile-bottom-btn enquire-btn"
          aria-label="Enquire Now"
        >
          <Send size={18} />
          <span>Enquire Now</span>
        </a>
      </div>
    </div>
  );
}
