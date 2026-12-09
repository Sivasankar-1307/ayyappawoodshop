import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Home, Hammer, DoorOpen, LayoutGrid } from 'lucide-react';
import { BUSINESS_INFO } from '../data/woodData';

export default function About() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start']
  });
  const secondaryOffsetY = useTransform(scrollYProgress, [0, 1], [16, -16]);

  const editorialEase = [0.22, 1, 0.36, 1];

  const applications = [
    { icon: Home, title: 'House Construction', desc: 'Heavy structural beams, pillars, and roof timbers built to endure.' },
    { icon: DoorOpen, title: 'Doors & Frames', desc: 'Teak and Jackfruit wood custom sized for grand entrance doors.' },
    { icon: LayoutGrid, title: 'Windows & Shutters', desc: 'Stable, seasoned timber sections for window frames and shutters.' },
    { icon: Hammer, title: 'Furniture & Woodwork', desc: 'Durable hardwood planks for custom furniture and general joinery.' }
  ];

  return (
    <section id="about" ref={sectionRef} className="about-section">
      <div className="container">
        <div className="about-grid">
          {/* Left Column: Visual Storytelling with Subtle Scroll Depth */}
          <motion.div
            className="about-image-column"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, ease: editorialEase }}
          >
            <div className="about-image-card">
              <img
                src="/assets/gallery_02.jpg"
                alt="Ayyappa WoodShop Timber Yard and Log Inspection"
                className="about-primary-img"
              />
              <div className="about-badge-overlay">
                <span className="badge-number">Panaivilai Yard</span>
                <span className="badge-text">Colachel, Kanyakumari</span>
              </div>
            </div>

            <motion.div
              className="about-secondary-img-wrapper"
              style={{ y: secondaryOffsetY }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.75, delay: 0.15, ease: editorialEase }}
            >
              <img
                src="/assets/gallery_07.jpg"
                alt="Ayyappa WoodShop Storage Yard"
                className="about-secondary-img"
              />
            </motion.div>
          </motion.div>

          {/* Right Column: Editorial Text & Ethos */}
          <motion.div
            className="about-text-column"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, delay: 0.1, ease: editorialEase }}
          >
            <span className="section-tag">About Ayyappa Wood Shop</span>
            <h2 className="section-title">
              Ayyappa Wood Shop Colachel, <br />
              <span className="text-wood-highlight">Rooted in Local Quality &amp; Trust.</span>
            </h2>

            <div className="about-quote-box">
              <p className="about-quote-text">
                &ldquo;{BUSINESS_INFO.about}&rdquo;
              </p>
            </div>

            <p className="about-paragraph">
              Whether you are an independent homeowner planning your dream house construction, a master carpenter crafting bespoke entrance doors, or a contractor sourcing reliable timber beams, <strong>Ayyappa Wood Shop</strong> in Panaivilai provides genuine wood varieties tailored to your exact specifications.
            </p>

            {/* Application Highlights */}
            <div className="about-applications-grid">
              {applications.map((item, idx) => {
                const IconComp = item.icon;
                return (
                  <motion.div
                    key={idx}
                    className="application-item"
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.15 + idx * 0.08, ease: editorialEase }}
                  >
                    <div className="application-icon-box">
                      <IconComp size={17} />
                    </div>
                    <div>
                      <h4 className="application-title">{item.title}</h4>
                      <p className="application-desc">{item.desc}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
