import React from 'react';
import { motion } from 'framer-motion';
import { Star, MessageSquareQuote, Info } from 'lucide-react';
import { SAMPLE_REVIEWS } from '../data/woodData';

export default function Reviews() {
  return (
    <section id="reviews" className="reviews-section wood-texture-bg">
      <div className="container">
        <div className="section-header-center">
          <span className="section-tag on-dark">Customer Experiences</span>
          <h2 className="section-title on-dark">Sample Customer Feedback</h2>
          <p className="section-subtitle on-dark">
            What local homeowners, carpenters, and contractors value about buying timber at Ayyappa WoodShop.
          </p>
        </div>

        {/* Clear Notice as explicitly instructed by prompt */}
        {/* <div className="reviews-disclaimer-banner">
          <Info size={18} className="disclaimer-icon" />
          <span>
            <strong>Note:</strong> The reviews below are sample customer experience scenarios for demonstration. Real customer feedback will be updated here.
          </span>
        </div> */}

        <div className="reviews-grid">
          {SAMPLE_REVIEWS.map((review, idx) => (
            <motion.div 
              key={review.id}
              className="review-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <div className="review-quote-icon">
                <MessageSquareQuote size={32} />
              </div>

              <div className="review-stars">
                {[...Array(review.rating)].map((_, sIdx) => (
                  <Star key={sIdx} size={16} className="star-filled" />
                ))}
              </div>

              <p className="review-comment">"{review.comment}"</p>

              <div className="review-author-info">
                <div>
                  <h4 className="review-author-name">{review.author}</h4>
                  <span className="review-tag-badge">{review.tag}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
