import React from 'react';
import { Phone, MessageSquare, MapPin, Trees, Truck, Tag, Star } from 'lucide-react';
import { BUSINESS_INFO } from '../data/woodData';

export default function AnnouncementTicker() {
  const tickerItems = [
    {
      icon: Trees,
      text: "Quality Teak, Malaysian Vengai, Jackfruit, Naattu Vengai & Neem Wood Available"
    },
    {
      icon: MapPin,
      text: "Panaivilai, Colachel • Serving PIN Code 629251 & Surrounding Kanyakumari Areas"
    },
    {
      icon: Phone,
      text: `Direct Shop Orders & Inquiries: Call ${BUSINESS_INFO.phoneNumbers[0].display} / ${BUSINESS_INFO.phoneNumbers[1].display}`
    },
    {
      icon: Truck,
      text: "Prompt Timber Transport & Construction Site Delivery Available"
    },
    {
      icon: Tag,
      text: "Reasonable Yard Pricing for Homeowners, Carpenters & Building Contractors"
    }
  ];

  // Triplicate array for seamless infinite right-to-left loop
  const marqueeList = [...tickerItems, ...tickerItems, ...tickerItems];

  const whatsappUrl = `https://wa.me/91${BUSINESS_INFO.phoneNumbers[0].raw}?text=${encodeURIComponent("Hello Ayyappa WoodShop, I am inquiring about timber availability.")}`;

  return (
    <div className="announcement-ticker-bar" role="region" aria-label="Business Announcements">
      <div className="ticker-track-wrapper">
        <div className="ticker-track">
          {marqueeList.map((item, idx) => {
            const IconComponent = item.icon;
            return (
              <div key={idx} className="ticker-item">
                <IconComponent size={14} className="ticker-icon" />
                <span className="ticker-text">{item.text}</span>
                <span className="ticker-separator">•</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
