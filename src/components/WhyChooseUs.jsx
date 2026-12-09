import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Layers, Tag, MapPin, Hammer, Truck } from 'lucide-react';

export default function WhyChooseUs() {
  const editorialEase = [0.22, 1, 0.36, 1];

  const reasons = [
    {
      icon: ShieldCheck,
      title: 'Quality Timber Selection',
      desc: 'Each log and sawn section is evaluated for structural integrity, grain strength, and suitability before sale.',
      mobileDesc: 'Checked for grain strength & quality.'
    },
    {
      icon: Layers,
      title: 'Multiple Wood Varieties',
      desc: 'Stocking Teak, Malaysian Vengai, Jackfruit, Naattu Vengai, Neem, and general timber options under one local roof.',
      mobileDesc: 'Teak, Vengai, Jackfruit & Neem.'
    },
    {
      icon: Tag,
      title: 'Reasonable Pricing',
      desc: 'Honest yard rates suitable for local homeowners, self-builders, carpenters, and commercial contractors.',
      mobileDesc: 'Direct yard rates for all projects.'
    },
    {
      icon: MapPin,
      title: 'Local & Accessible Yard',
      desc: 'Conveniently located at Panavilai, Colachel—easy for on-site inspection, timber selection, and quick dispatch.',
      mobileDesc: 'Easy yard visit in Panavilai, Colachel.'
    },
    {
      icon: Hammer,
      title: 'Construction & Joinery Ready',
      desc: 'Timber tailored for house beams, door frames, window shutters, roof structures, and custom woodwork.',
      mobileDesc: 'Sized for doors, frames & beams.'
    },
    {
      icon: Truck,
      title: 'Delivery in 629251 Area',
      desc: 'Prompt local transport and delivery available across Colachel and surrounding PIN code 629251 locations.',
      mobileDesc: 'Prompt delivery around PIN 629251.'
    }
  ];

  return (
    <section id="why-us" className="why-section">
      <div className="container">
        <motion.div
          className="section-header-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, ease: editorialEase }}
        >
          <span className="section-tag">Our Trust &amp; Values</span>
          <h2 className="section-title">Why Local Customers Rely on Ayyappa WoodShop</h2>
          <p className="section-subtitle">
            A straightforward, customer-first approach to supplying genuine timber for your construction and carpentry needs.
          </p>
        </motion.div>

        <div className="why-grid">
          {reasons.map((reason, idx) => {
            const IconComp = reason.icon;
            return (
              <motion.div
                key={idx}
                className="why-card"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.55, delay: idx * 0.05, ease: editorialEase }}
              >
                <div className="why-icon-box">
                  <IconComp size={20} />
                </div>
                <h3 className="why-card-title">{reason.title}</h3>
                <p className="why-card-desc why-desc-desktop">{reason.desc}</p>
                <p className="why-card-desc why-desc-mobile">{reason.mobileDesc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
