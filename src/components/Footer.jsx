import React from 'react';
import { MapPin, Phone, MessageSquare, Navigation, ExternalLink, Heart } from 'lucide-react';
import { BUSINESS_INFO } from '../data/woodData';

export default function Footer() {
  return (
    <footer className="footer-section">
      {/* Top Map & Directions Bar */}
      <div className="footer-map-container">
        <div className="container">
          <div className="map-wrapper-card">
            <div className="map-info-banner">
              <div className="map-banner-header">
                <MapPin size={24} className="icon-gold" />
                <div>
                  <h3 className="map-banner-title">Visit Our Timber Shop Yard</h3>
                  <p className="map-banner-address">{BUSINESS_INFO.location.fullAddress}</p>
                </div>
              </div>
              <a 
                href={BUSINESS_INFO.location.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary map-directions-btn"
              >
                <Navigation size={18} />
                <span>Get Directions on Google Maps</span>
                <ExternalLink size={14} />
              </a>
            </div>

            {/* Embedded Google Map */}
            <div className="map-iframe-holder">
              <iframe
                title="Ayyappa WoodShop Location Map"
                src="https://maps.google.com/maps?q=56MR%2BVWQ,%20Panavilai,%20Colachel,%20Tamil%20Nadu%20629251&t=&z=15&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="320"
                style={{ border: 0, filter: 'contrast(1.05) saturate(0.95)' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links & Info */}
      <div className="footer-body">
        <div className="container footer-grid">
          {/* Brand Info Column */}
          <div className="footer-col brand-col">
            <div className="footer-brand">
              <img src="/assets/logo.jpeg" alt="Ayyappa WoodShop Logo" className="footer-logo-img" />
              <div>
                <h4 className="footer-brand-title">Ayyappa WoodShop</h4>
                <p className="footer-brand-sub">Quality Timber Sales</p>
              </div>
            </div>
            <p className="footer-brand-desc">
              Trusted wood supplier located in Panaivilai, Colachel. Offering quality Teak, Malaysian Vengai, Jackfruit, Naattu Vengai, and Neem wood at reasonable prices.
            </p>
          </div>

          {/* Quick Nav Links */}
          <div className="footer-col">
            <h4 className="footer-heading">Quick Links</h4>
            <ul className="footer-links">
              <li><a href="#hero">Home</a></li>
              <li><a href="#about">About Our Yard</a></li>
              <li><a href="#varieties">Wood Varieties</a></li>
              <li><a href="#why-us">Why Choose Us</a></li>
              <li><a href="#gallery">Shop Gallery</a></li>
              <li><a href="#reviews">Customer Feedback</a></li>
              <li><a href="#delivery">Delivery Area</a></li>
              <li><a href="#contact">Contact & Inquiry</a></li>
              <li><a href="#faq">FAQ</a></li>
            </ul>
          </div>

          {/* Wood Varieties List */}
          <div className="footer-col">
            <h4 className="footer-heading">Wood Varieties</h4>
            <ul className="footer-links">
              <li><a href="#varieties">Teak Wood</a></li>
              <li><a href="#varieties">Malaysian Vengai</a></li>
              <li><a href="#varieties">Jackfruit Wood</a></li>
              <li><a href="#varieties">Naattu Vengai</a></li>
              <li><a href="#varieties">Neem Wood</a></li>
              <li><a href="#varieties">Custom Sourced Timber</a></li>
            </ul>
          </div>

          {/* Contact Details Column */}
          <div className="footer-col contact-col">
            <h4 className="footer-heading">Shop Contact</h4>
            <div className="footer-contact-items">
              <div className="footer-contact-row">
                <MapPin size={18} className="footer-icon" />
                <span>56MR+VWQ, Panavilai, Colachel, Tamil Nadu 629251</span>
              </div>

              <div className="footer-contact-row">
                <Phone size={18} className="footer-icon" />
                <div>
                  <a href={`tel:${BUSINESS_INFO.phoneNumbers[0].raw}`}>{BUSINESS_INFO.phoneNumbers[0].display}</a>
                  {' / '}
                  <a href={`tel:${BUSINESS_INFO.phoneNumbers[1].raw}`}>{BUSINESS_INFO.phoneNumbers[1].display}</a>
                </div>
              </div>

              <div className="footer-contact-row">
                <MessageSquare size={18} className="footer-icon wa" />
                <a 
                  href={`https://wa.me/91${BUSINESS_INFO.phoneNumbers[0].raw}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-wa-link"
                >
                  WhatsApp Direct Inquiry
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="footer-bottom">
        <div className="container footer-bottom-flex">
          <p className="copyright-text">
            © {new Date().getFullYear()} Ayyappa WoodShop. All rights reserved. Panaivilai, Colachel, Kanyakumari.
          </p>
          <p className="footer-credit">
            Traditional Wood Craftsmanship • Modern Digital Experience
          </p>
        </div>
      </div>
    </footer>
  );
}
