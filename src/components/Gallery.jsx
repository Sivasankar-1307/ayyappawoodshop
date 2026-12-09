import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ZoomIn, Camera, Play, Pause, Grid, LayoutList } from 'lucide-react';
import { GALLERY_IMAGES } from '../data/woodData';
import LightboxModal from './LightboxModal';

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [isPaused, setIsPaused] = useState(false);
  const [viewMode, setViewMode] = useState('marquee'); // 'marquee' or 'grid'

  const filterCategories = ['All', 'Logs & Sourced Timber', 'Sawn Planks', 'Yard Operations'];

  const filteredImages = activeFilter === 'All' 
    ? GALLERY_IMAGES 
    : GALLERY_IMAGES.filter(img => img.category === activeFilter);

  // Duplicate images for infinite seamless loop animation
  const marqueeImages = [...filteredImages, ...filteredImages, ...filteredImages];

  const handleOpenLightbox = (index) => {
    // Map index back to original filteredImages array index
    const realIndex = index % filteredImages.length;
    setLightboxIndex(realIndex);
  };

  const handleCloseLightbox = () => {
    setLightboxIndex(null);
  };

  const handlePrevImage = () => {
    setLightboxIndex((prev) => (prev === 0 ? filteredImages.length - 1 : prev - 1));
  };

  const handleNextImage = () => {
    setLightboxIndex((prev) => (prev === filteredImages.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="gallery" className="gallery-section">
      <div className="container">
        <motion.div
          className="section-header-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="section-tag">
            <Camera size={14} />
            <span>Inside Our Shop</span>
          </span>
          <h2 className="section-title">Ayyappa Wood Shop Gallery</h2>
          <p className="section-subtitle">
            Authentic photos from our Ayyappa Wood Shop Panaivilai yard showcasing log stock, sawn planks, sawmill operations, and timber quality.
          </p>
        </motion.div>

        {/* Filter & View Mode Controls */}
        <div className="gallery-controls-bar">
          <div className="gallery-filters">
            {filterCategories.map((category) => (
              <button
                key={category}
                className={`filter-btn ${activeFilter === category ? 'active' : ''}`}
                onClick={() => setActiveFilter(category)}
              >
                {category}
              </button>
            ))}
          </div>

          {/* <div className="gallery-view-toggles">
            <button 
              className={`view-toggle-btn ${viewMode === 'marquee' ? 'active' : ''}`}
              onClick={() => setViewMode('marquee')}
              title="Scrolling Reel View"
            >
              <LayoutList size={16} />
              <span>Scrolling Loop</span>
            </button>
            <button 
              className={`view-toggle-btn ${viewMode === 'grid' ? 'active' : ''}`}
              onClick={() => setViewMode('grid')}
              title="Grid View"
            >
              <Grid size={16} />
              <span>Grid View</span>
            </button>
          </div> */}
        </div>
      </div>

      {/* INFINITE SCROLLING MARQUEE REEL (Right to Left Loop) */}
      {viewMode === 'marquee' ? (
        <div className="marquee-container">
          <div className="marquee-top-bar container">
            <span className="marquee-hint">Hover to pause • Click photo for full view</span>
            <button 
              className="marquee-pause-btn"
              onClick={() => setIsPaused(!isPaused)}
            >
              {isPaused ? <Play size={14} /> : <Pause size={14} />}
              <span>{isPaused ? 'Resume Scroll' : 'Pause Scroll'}</span>
            </button>
          </div>

          <div className={`marquee-track-wrapper ${isPaused ? 'paused' : ''}`}>
            <div className="marquee-track">
              {marqueeImages.map((imgItem, idx) => (
                <div
                  key={`${imgItem.id}-${idx}`}
                  className="marquee-item-card"
                  onClick={() => handleOpenLightbox(idx)}
                >
                  <div className="gallery-img-wrapper">
                    <img 
                      src={imgItem.url} 
                      alt={imgItem.title} 
                      className="gallery-img"
                      loading="lazy"
                    />
                    <div className="gallery-hover-overlay">
                      <div className="gallery-zoom-icon">
                        <ZoomIn size={22} />
                      </div>
                      <span className="gallery-hover-title">{imgItem.title}</span>
                      <span className="gallery-hover-cat">{imgItem.category}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        /* STANDARD GRID VIEW ALTERNATIVE */
        <div className="container">
          <motion.div layout className="gallery-grid">
            <AnimatePresence>
              {filteredImages.map((imgItem, idx) => (
                <motion.div
                  layout
                  key={imgItem.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  className="gallery-item-card"
                  onClick={() => handleOpenLightbox(idx)}
                >
                  <div className="gallery-img-wrapper">
                    <img 
                      src={imgItem.url} 
                      alt={imgItem.title} 
                      className="gallery-img"
                      loading="lazy"
                    />
                    <div className="gallery-hover-overlay">
                      <div className="gallery-zoom-icon">
                        <ZoomIn size={22} />
                      </div>
                      <span className="gallery-hover-title">{imgItem.title}</span>
                      <span className="gallery-hover-cat">{imgItem.category}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      )}

      {/* Lightbox Modal Viewer */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <LightboxModal
            images={filteredImages}
            activeIndex={lightboxIndex}
            onClose={handleCloseLightbox}
            onPrev={handlePrevImage}
            onNext={handleNextImage}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
