import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, ArrowUpRight, Check, X } from 'lucide-react';
import { WOOD_VARIETIES, BUSINESS_INFO } from '../data/woodData';

export default function WoodVarieties() {
  const editorialEase = [0.22, 1, 0.36, 1];
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 639px)').matches : false
  );
  const [selectedWood, setSelectedWood] = useState(null);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 639px)');
    const handleChange = (e) => {
      setIsMobile(e.matches);
      if (!e.matches) {
        setSelectedWood(null);
      }
    };

    setIsMobile(mq.matches);
    mq.addEventListener('change', handleChange);
    return () => mq.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedWood(null);
    };

    if (selectedWood) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedWood]);

  const handleInquire = (woodName) => {
    const text = encodeURIComponent(
      `Hello Ayyappa WoodShop, I am interested in inquiring about ${woodName} availability and pricing for my project.`
    );
    const url = `https://wa.me/91${BUSINESS_INFO.phoneNumbers[0].raw}?text=${text}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleCardKeyDown = (e, wood) => {
    if (!isMobile) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setSelectedWood(wood);
    }
  };

  return (
    <section id="varieties" className="varieties-section">
      <div className="container">
        <motion.div
          className="section-header-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, ease: editorialEase }}
        >
          <span className="section-tag">Our Timber Collection</span>
          <h2 className="section-title">
            Quality Wood Varieties for Construction &amp; Joinery
          </h2>
          <p className="section-subtitle">
            Carefully selected timber logs and sawn sections available at direct shop pricing in Panaivilai, Colachel.
          </p>
        </motion.div>

        <div className="varieties-grid">
          {WOOD_VARIETIES.map((wood, idx) => (
            <motion.article
              key={wood.id}
              className="wood-card"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.65, delay: idx * 0.06, ease: editorialEase }}
              onClick={isMobile ? () => setSelectedWood(wood) : undefined}
              onKeyDown={isMobile ? (e) => handleCardKeyDown(e, wood) : undefined}
              role={isMobile ? 'button' : undefined}
              tabIndex={isMobile ? 0 : undefined}
              aria-label={isMobile ? `View full details for ${wood.name}` : undefined}
            >
              <div className="wood-card-image-wrapper">
                <img
                  src={wood.image}
                  alt={`${wood.name} at Ayyappa WoodShop`}
                  className="wood-card-img"
                  loading="lazy"
                />
                <span className="wood-badge">{wood.badge}</span>
              </div>

              <div className="wood-card-body">
                <span className="wood-category-label">{wood.category}</span>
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
                    <span className="wood-inquire-btn-label">
                      <MessageSquare size={15} />
                      <span>Inquire via WhatsApp</span>
                    </span>
                    <ArrowUpRight size={16} className="btn-arrow" />
                  </button>
                </div>

                {/* Compact Mobile Tap Cue */}
                <span className="wood-mobile-cue" aria-hidden="true">
                  <span>View Details</span>
                  <ArrowUpRight size={13} />
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Mobile Full-Details Sheet Modal */}
      <AnimatePresence>
        {selectedWood && (
          <motion.div
            className="wood-detail-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setSelectedWood(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="wood-detail-title"
          >
            <motion.div
              className="wood-detail-sheet"
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ duration: 0.32, ease: editorialEase }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="wood-detail-handle" aria-hidden="true" />

              <button
                className="wood-detail-close"
                onClick={() => setSelectedWood(null)}
                aria-label="Close wood details"
              >
                <X size={18} />
              </button>

              <div className="wood-detail-image-wrap">
                <img
                  src={selectedWood.image}
                  alt={`${selectedWood.name} at Ayyappa WoodShop`}
                  className="wood-detail-img"
                />
                <span className="wood-badge">{selectedWood.badge}</span>
              </div>

              <div className="wood-detail-content">
                <span className="wood-category-label">{selectedWood.category}</span>
                <h3 id="wood-detail-title" className="wood-detail-title">
                  {selectedWood.name}
                </h3>
                <p className="wood-detail-desc">{selectedWood.description}</p>

                <div className="wood-detail-apps">
                  <span className="applications-label">Ideal For:</span>
                  <div className="applications-tags">
                    {selectedWood.applications.map((app, aIdx) => (
                      <span key={aIdx} className="app-pill">
                        <Check size={12} className="app-pill-check" />
                        {app}
                      </span>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => handleInquire(selectedWood.name)}
                  className="btn-whatsapp-solid wood-detail-cta"
                >
                  <MessageSquare size={17} />
                  <span>Inquire via WhatsApp</span>
                  <ArrowUpRight size={17} />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
