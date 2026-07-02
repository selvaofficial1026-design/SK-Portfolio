import React from 'react';
import { motion } from 'framer-motion';
import { Globe, Smartphone, Code, Zap } from 'lucide-react';
import './Services.css';

const services = [
  {
    title: "Website Development",
    description: "Award-winning, highly interactive, and lightning-fast web applications crafted with cutting-edge technologies.",
    icon: <Globe size={40} className="accent-text" />,
    features: ["Custom UI/UX Design", "Single Page Applications", "SEO Optimization"]
  },
  {
    title: "Application Development",
    description: "Robust, scalable, and premium mobile applications designed to provide seamless user experiences across all devices.",
    icon: <Smartphone size={40} className="accent-text" />,
    features: ["Cross-Platform Apps", "High Performance", "Cloud Integration"]
  }
];

const Services = () => {
  return (
    <section id="services" className="services-section container">
      <motion.div 
        className="section-header"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="gradient-text">Our Expertise</h2>
        <p>Elevating brands through state-of-the-art engineering.</p>
      </motion.div>

      <div className="services-grid">
        {services.map((service, index) => (
          <motion.div 
            key={index}
            className="service-card glass"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            whileHover={{ y: -10, boxShadow: "0 20px 40px rgba(0, 255, 204, 0.1)" }}
          >
            <div className="icon-wrapper">
              {service.icon}
            </div>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
            <ul className="feature-list">
              {service.features.map((feature, i) => (
                <li key={i}><Zap size={16} className="accent-text" /> {feature}</li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Services;
