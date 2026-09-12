import React from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, ArrowUpRight, Check } from 'lucide-react';
import { WOOD_VARIETIES, BUSINESS_INFO } from '../data/woodData';

export default function WoodVarieties() {
  const cinematicEase = [0.22, 1, 0.36, 1];

  const handleInquire = (woodName) => {
    const text = encodeURIComponent(`Hello Ayyappa WoodShop, I am interested in inquiring about ${woodName} availability and pricing for my project.`);
    const url = `https://wa.me/91${BUSINESS_INFO.phoneNumbers[0].raw}?text=${text}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="varieties" className="varieties-section wood-texture-bg">
      <div className="container">
        <motion.div 
          className="section-header-center"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, ease: cinematicEase }}
        >
          <span className="section-tag on-dark">Our Timber Collection</span>
          <h2 className="section-title on-dark">
            Quality Wood Varieties for Construction & Joinery
          </h2>
          <p className="section-subtitle on-dark">
            Carefully selected timber logs and sawn sections available at direct shop pricing in Panaivilai, Colachel.
          </p>
        </motion.div>

        <div className="varieties-grid">
          {WOOD_VARIETIES.map((wood, idx) => (
            <motion.div 
              key={wood.id}
              className="wood-card"
              initial={{ opacity: 0, scale: 0.96, y: 30 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.65, delay: idx * 0.08, ease: cinematicEase }}
            >
              <div className="wood-card-image-wrapper">
                <img 
                  src={wood.image} 
                  alt={`${wood.name} at Ayyappa WoodShop`} 
                  className="wood-card-img"
                  loading="lazy"
                />
                <span className="wood-badge">{wood.badge}</span>
                <span className="wood-category-tag">{wood.category}</span>
              </div>

              <div className="wood-card-body">
                <h3 className="wood-name">{wood.name}</h3>
                <p className="wood-description">{wood.description}</p>

                <div className="wood-applications">
                  <span className="applications-label">Ideal For:</span>
                  <div className="applications-tags">
                    {wood.applications.map((app, aIdx) => (
                      <span key={aIdx} className="app-pill">
                        <Check size={12} className="app-pill-check" />
                        {app}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="wood-card-footer">
                  <button 
                    onClick={() => handleInquire(wood.name)}
                    className="wood-inquire-btn"
                    aria-label={`Inquire about ${wood.name} on WhatsApp`}
                  >
                    <MessageSquare size={16} />
                    <span>Inquire via WhatsApp</span>
                    <ArrowUpRight size={16} className="btn-arrow" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
