import React, { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';

export default function LightboxModal({ images, activeIndex, onClose, onPrev, onNext }) {
  const activeImage = images[activeIndex];

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [onClose, onPrev, onNext]);

  if (!activeImage) return null;

  return (
    <div className="lightbox-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="Image Lightbox Viewer">
      <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
        {/* Top Header Controls */}
        <div className="lightbox-header">
          <div className="lightbox-info">
            <span className="lightbox-counter">
              {activeIndex + 1} of {images.length}
            </span>
            <span className="lightbox-title">{activeImage.title}</span>
          </div>
          <button className="lightbox-close-btn" onClick={onClose} aria-label="Close lightbox">
            <X size={24} />
          </button>
        </div>

        {/* Main Image View */}
        <div className="lightbox-stage">
          <button 
            className="lightbox-nav-btn prev" 
            onClick={onPrev} 
            aria-label="Previous image"
          >
            <ChevronLeft size={28} />
          </button>

          <div className="lightbox-image-container">
            <img 
              src={activeImage.url} 
              alt={activeImage.title} 
              className="lightbox-img" 
            />
          </div>

          <button 
            className="lightbox-nav-btn next" 
            onClick={onNext} 
            aria-label="Next image"
          >
            <ChevronRight size={28} />
          </button>
        </div>

        {/* Footer Caption */}
        <div className="lightbox-footer">
          <p className="lightbox-caption">{activeImage.description}</p>
          <span className="lightbox-category">{activeImage.category}</span>
        </div>
      </div>
    </div>
  );
}
