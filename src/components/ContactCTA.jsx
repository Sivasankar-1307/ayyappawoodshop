import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, MessageSquare, Send, MapPin, CheckCircle } from 'lucide-react';
import { BUSINESS_INFO, WOOD_VARIETIES } from '../data/woodData';

export default function ContactCTA() {
  const editorialEase = [0.22, 1, 0.36, 1];

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    woodVariety: 'Teak Wood',
    requirement: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const text = encodeURIComponent(
      `Hello Ayyappa WoodShop,\n\nName: ${formData.name}\nPhone: ${formData.phone}\nWood Requirement: ${formData.woodVariety}\nDetails: ${formData.requirement}`
    );
    const whatsappUrl = `https://wa.me/91${BUSINESS_INFO.phoneNumbers[0].raw}?text=${text}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    setSubmitted(true);
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <div className="contact-grid">
          {/* Left Column: Direct Call & WhatsApp Contact */}
          <motion.div
            className="contact-info-col"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, ease: editorialEase }}
          >
            <span className="section-tag on-dark">Contact Us</span>
            <h2 className="section-title on-dark">
              Looking for the Right Wood for Your Project?
            </h2>
            <p className="section-subtitle on-dark">
              Get in touch with Ayyappa WoodShop for wood varieties, custom sizes, stock availability and reasonable pricing.
            </p>

            <div className="contact-cards-stack">
              {/* Call */}
              <div className="contact-card">
                <div className="contact-card-icon">
                  <Phone size={20} />
                </div>
                <div className="contact-card-content">
                  <span className="contact-card-label">Direct Phone / Call</span>
                  <div className="contact-card-numbers">
                    {BUSINESS_INFO.phoneNumbers.map((phone, idx) => (
                      <a
                        key={idx}
                        href={`tel:${phone.raw}`}
                        className="contact-phone-link"
                      >
                        {phone.display}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              {/* WhatsApp */}
              <div className="contact-card">
                <div className="contact-card-icon wa-icon">
                  <MessageSquare size={20} />
                </div>
                <div className="contact-card-content">
                  <span className="contact-card-label">Instant WhatsApp Query</span>
                  <p className="contact-card-subtext">Send us your timber requirements for quick pricing.</p>
                  <a
                    href={`https://wa.me/91${BUSINESS_INFO.phoneNumbers[0].raw}?text=${encodeURIComponent('Hello Ayyappa WoodShop, I would like to inquire about timber prices.')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-wa-action"
                  >
                    <span>Message on WhatsApp</span>
                    <MessageSquare size={15} />
                  </a>
                </div>
              </div>

              {/* Shop Location */}
              <div className="contact-card">
                <div className="contact-card-icon">
                  <MapPin size={20} />
                </div>
                <div className="contact-card-content">
                  <span className="contact-card-label">Shop Location</span>
                  <p className="contact-address-text">{BUSINESS_INFO.location.fullAddress}</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Quick Timber Inquiry Form */}
          <motion.div
            className="contact-form-col"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, delay: 0.1, ease: editorialEase }}
          >
            <div className="inquiry-form-card">
              <h3 className="form-card-title">Send a Quick Inquiry</h3>
              <p className="form-card-sub">Fill out your wood needs and connect directly via WhatsApp.</p>

              {submitted ? (
                <div className="form-success-state">
                  <CheckCircle size={44} className="success-icon" />
                  <h4>Inquiry Prepared!</h4>
                  <p>Opening WhatsApp to send your request directly to Ayyappa WoodShop.</p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="btn-secondary"
                    style={{ marginTop: '1.25rem' }}
                  >
                    Send Another Requirement
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="inquiry-form">
                  <div className="form-group">
                    <label htmlFor="name">Your Name</label>
                    <input
                      type="text"
                      id="name"
                      required
                      placeholder="e.g. Ramesh Kumar"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="phone">Phone / WhatsApp Number</label>
                    <input
                      type="tel"
                      id="phone"
                      required
                      placeholder="e.g. 9876543210"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="woodVariety">Wood Variety Needed</label>
                    <select
                      id="woodVariety"
                      value={formData.woodVariety}
                      onChange={(e) => setFormData({ ...formData, woodVariety: e.target.value })}
                    >
                      {WOOD_VARIETIES.map((wood) => (
                        <option key={wood.id} value={wood.name}>
                          {wood.name}
                        </option>
                      ))}
                      <option value="Multiple / General Timber">Multiple / General Timber</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="requirement">Project / Wood Details</label>
                    <textarea
                      id="requirement"
                      rows={3}
                      placeholder="e.g. House door frames, roof beams, or furniture wood dimensions..."
                      value={formData.requirement}
                      onChange={(e) => setFormData({ ...formData, requirement: e.target.value })}
                    ></textarea>
                  </div>

                  <button type="submit" className="btn-whatsapp-solid form-submit-btn">
                    <Send size={17} />
                    <span>Send Inquiry on WhatsApp</span>
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
