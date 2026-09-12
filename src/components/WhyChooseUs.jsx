import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Layers, Tag, MapPin, Hammer, Truck } from 'lucide-react';

export default function WhyChooseUs() {
  const reasons = [
    {
      icon: ShieldCheck,
      title: 'Quality Timber Selection',
      desc: 'Each log and sawn section is evaluated for structural integrity, grain strength, and suitability before sale.'
    },
    {
      icon: Layers,
      title: 'Multiple Wood Varieties',
      desc: 'Stocking Teak, Malaysian Vengai, Jackfruit, Naattu Vengai, Neem, and general timber options under one local roof.'
    },
    {
      icon: Tag,
      title: 'Reasonable Pricing',
      desc: 'Honest yard rates suitable for local homeowners, self-builders, carpenters, and commercial contractors.'
    },
    {
      icon: MapPin,
      title: 'Local & Accessible Yard',
      desc: 'Conveniently located at Panavilai, Colachel—easy for on-site inspection, timber selection, and quick dispatch.'
    },
    {
      icon: Hammer,
      title: 'Construction & Joinery Ready',
      desc: 'Timber tailored for house beams, door frames, window shutters, roof structures, and custom woodwork.'
    },
    {
      icon: Truck,
      title: 'Delivery in 629251 Area',
      desc: 'Prompt local transport and delivery available across Colachel and surrounding PIN code 629251 locations.'
    }
  ];

  return (
    <section id="why-us" className="why-section">
      <div className="container">
        <div className="section-header-center">
          <span className="section-tag">Our Trust & Values</span>
          <h2 className="section-title">Why Local Customers Rely on Ayyappa WoodShop</h2>
          <p className="section-subtitle">
            A straightforward, customer-first approach to supplying genuine timber for your construction and carpentry needs.
          </p>
        </div>

        <div className="why-grid">
          {reasons.map((reason, idx) => {
            const IconComp = reason.icon;
            return (
              <motion.div 
                key={idx}
                className="why-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: idx * 0.07 }}
              >
                <div className="why-icon-box">
                  <IconComp size={24} />
                </div>
                <h3 className="why-card-title">{reason.title}</h3>
                <p className="why-card-desc">{reason.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
