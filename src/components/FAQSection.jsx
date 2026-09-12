import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle, MapPin, Phone, Truck, ShieldCheck, ExternalLink, MessageSquare } from 'lucide-react';
import { BUSINESS_INFO } from '../data/woodData';

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      question: "Where is Ayyappa Wood Shop located?",
      answer: `Ayyappa Wood Shop (also known as Ayyappa Wood Sales Shop) is physically located at 56MR+VWQ, Panaivilai, Colachel, Tamil Nadu 629251 in Kanyakumari District. We welcome homeowners, carpenters, and contractors to visit our timber yard in person to inspect our raw wood logs and sawn planks.`,
      icon: MapPin,
      actionText: "Get Directions on Google Maps",
      actionUrl: BUSINESS_INFO.location.googleMapsUrl,
      actionIcon: ExternalLink
    },
    {
      question: "What wood varieties can I buy at Ayyappa Wood Shop Colachel?",
      answer: "We specialize in top-grade Teak wood, Malaysian Vengai wood, Jackfruit wood, Naattu Vengai wood, Neem wood, and custom timber sections. Whether you need heavy structural timber for roof beams, door frames, window shutters, or fine joinery, we supply custom-sized timber at direct yard pricing.",
      icon: ShieldCheck,
      actionText: "Explore Wood Varieties Above",
      actionUrl: "#varieties",
      actionIcon: ExternalLink
    },
    {
      question: "Does Ayyappa Wood Shop offer timber delivery around Colachel & PIN 629251?",
      answer: `Yes! Ayyappa Wood Shop provides reliable local timber transport and delivery service for house construction sites, carpentry workshops, and residential projects across Panaivilai, Colachel, and all surrounding areas in PIN code 629251 in Kanyakumari district.`,
      icon: Truck,
      actionText: "Check Delivery Info",
      actionUrl: "#delivery",
      actionIcon: ExternalLink
    },
    {
      question: "How do I place an order or get timber prices from Ayyappa Wood Shop?",
      answer: `Getting price estimates is fast and simple. You can call or WhatsApp our owner directly at ${BUSINESS_INFO.phoneNumbers[0].display} (+91 9442307813) or ${BUSINESS_INFO.phoneNumbers[1].display} (+91 6382302016). Share your timber requirements, measurements, or house plans for instant assistance.`,
      icon: Phone,
      actionText: "Chat on WhatsApp",
      actionUrl: `https://wa.me/91${BUSINESS_INFO.phoneNumbers[0].raw}?text=${encodeURIComponent("Hello Ayyappa WoodShop, I want to inquire about timber prices.")}`,
      actionIcon: MessageSquare
    }
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="faq-section">
      <div className="container faq-container">
        {/* Header */}
        <div className="faq-header">
          <span className="section-tag">
            <HelpCircle size={16} />
            <span>Frequently Asked Questions</span>
          </span>
          <h2 className="section-title">
            Questions About <span className="text-gold-gradient">Ayyappa Wood Shop</span>
          </h2>
          <p className="section-subtitle">
            Find clear, immediate answers regarding timber log sourcing, wood varieties, Panaivilai yard visits, pricing, and delivery across Colachel & Kanyakumari.
          </p>
        </div>

        {/* Accordion Stack */}
        <div className="faq-accordion-stack">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            const IconComponent = faq.icon;
            const ActionIcon = faq.actionIcon;

            return (
              <div 
                key={idx} 
                className={`faq-card ${isOpen ? 'open' : ''}`}
              >
                <button
                  onClick={() => toggleFAQ(idx)}
                  className="faq-card-button"
                  aria-expanded={isOpen}
                >
                  <div className="faq-question-flex">
                    <div className="faq-icon-box">
                      <IconComponent size={22} />
                    </div>
                    <span className="faq-question-text">{faq.question}</span>
                  </div>

                  <div className="faq-toggle-badge">
                    <motion.div
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <ChevronDown size={18} />
                    </motion.div>
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      className="faq-answer-wrapper"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <div className="faq-answer-content">
                        <p>{faq.answer}</p>

                        {faq.actionText && (
                          <a 
                            href={faq.actionUrl} 
                            target={faq.actionUrl.startsWith('http') ? "_blank" : "_self"}
                            rel={faq.actionUrl.startsWith('http') ? "noopener noreferrer" : ""}
                            className="faq-action-badge"
                          >
                            <span>{faq.actionText}</span>
                            <ActionIcon size={14} />
                          </a>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
