import React from 'react';
import { MessageSquare } from 'lucide-react';
import { BUSINESS_INFO } from '../data/woodData';

export default function FloatingWhatsApp() {
  const whatsappMessage = encodeURIComponent("Hello Ayyappa WoodShop, I would like to inquire about your wood varieties and pricing.");
  const whatsappUrl = `https://wa.me/91${BUSINESS_INFO.phoneNumbers[0].raw}?text=${whatsappMessage}`;

  return (
    <a 
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="floating-whatsapp-btn"
      aria-label="Chat with Ayyappa WoodShop on WhatsApp"
      title="Chat on WhatsApp"
    >
      <div className="floating-wa-pulse"></div>
      <MessageSquare size={24} className="floating-wa-icon" />
      <span className="floating-wa-tooltip">Chat on WhatsApp</span>
    </a>
  );
}
