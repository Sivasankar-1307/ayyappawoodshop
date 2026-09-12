import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Truck, MapPin, CheckCircle, MessageSquare, Search } from 'lucide-react';
import { BUSINESS_INFO } from '../data/woodData';

export default function DeliveryArea() {
  const [pinInput, setPinInput] = useState('');
  const [checkResult, setCheckResult] = useState(null);

  const handleCheckPin = (e) => {
    e.preventDefault();
    const cleanPin = pinInput.trim();
    if (!cleanPin) return;

    if (cleanPin === '629251' || cleanPin.startsWith('629')) {
      setCheckResult({
        status: 'available',
        message: `Delivery is active for PIN ${cleanPin} and nearby Kanyakumari locations!`
      });
    } else {
      setCheckResult({
        status: 'inquire',
        message: `PIN ${cleanPin} is outside 629251. Contact us via WhatsApp to confirm custom transport arrangements.`
      });
    }
  };

  const whatsappDeliveryUrl = `https://wa.me/91${BUSINESS_INFO.phoneNumbers[0].raw}?text=${encodeURIComponent("Hello Ayyappa WoodShop, I want to check timber delivery availability for my site location.")}`;

  return (
    <section id="delivery" className="delivery-section">
      <div className="container">
        <div className="delivery-card-banner">
          <div className="delivery-grid">
            {/* Left Info Column */}
            <motion.div 
              className="delivery-info-col"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="delivery-badge-pill">
                <Truck size={16} />
                <span>Local Transport & Delivery</span>
              </div>

              <h2 className="delivery-title">
                Delivery Available Around PIN 629251
              </h2>

              <p className="delivery-description">
                We organize prompt, safe timber transport for heavy logs, structural beams, and sawn door planks directly to your construction site or carpentry workshop across Colachel and surrounding areas in Kanyakumari district.
              </p>

              <div className="delivery-features-list">
                <div className="delivery-feature-item">
                  <CheckCircle size={18} className="delivery-check-icon" />
                  <span>Direct transport from Panaivilai wood yard</span>
                </div>
                <div className="delivery-feature-item">
                  <CheckCircle size={18} className="delivery-check-icon" />
                  <span>Carefully secured handling for polished & sawn wood</span>
                </div>
                <div className="delivery-feature-item">
                  <CheckCircle size={18} className="delivery-check-icon" />
                  <span>Flexible delivery timing for house builders & carpenters</span>
                </div>
              </div>

              <div className="delivery-cta-wrap">
                <a 
                  href={whatsappDeliveryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp"
                >
                  <MessageSquare size={18} />
                  <span>Check Delivery Availability</span>
                </a>
              </div>
            </motion.div>

            {/* Right Interactive Widget Column */}
            <motion.div 
              className="delivery-widget-col"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="pin-checker-card">
                <h3 className="pin-checker-title">
                  <MapPin size={20} className="icon-gold" />
                  <span>Quick PIN Code Checker</span>
                </h3>
                <p className="pin-checker-sub">
                  Enter your 6-digit postal PIN code to verify direct local delivery coverage.
                </p>

                <form onSubmit={handleCheckPin} className="pin-form">
                  <div className="pin-input-group">
                    <input 
                      type="text" 
                      placeholder="e.g. 629251" 
                      value={pinInput}
                      onChange={(e) => setPinInput(e.target.value)}
                      maxLength={6}
                      className="pin-input"
                      required
                    />
                    <button type="submit" className="pin-submit-btn">
                      <Search size={18} />
                      <span>Check</span>
                    </button>
                  </div>
                </form>

                {checkResult && (
                  <div className={`pin-result-box ${checkResult.status}`}>
                    <p>{checkResult.message}</p>
                    <a 
                      href={whatsappDeliveryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="pin-result-link"
                    >
                      Confirm via WhatsApp →
                    </a>
                  </div>
                )}

                <div className="primary-delivery-zone">
                  <span>Primary Service Zone:</span>
                  <strong>Panaivilai, Colachel & Surrounding PIN 629251 Areas</strong>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
