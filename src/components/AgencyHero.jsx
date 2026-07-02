import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Zap, ShieldCheck } from 'lucide-react';
import './AgencyHero.css';

const AgencyHero = () => {

  const fadeUpVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  const gridVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.2, delayChildren: 0.4 } }
  };

  return (
    <div className="agency-app-window">
      <div className="agency-hero-container">
        
        <motion.h1 
          className="agency-h1"
          initial="hidden"
          animate="visible"
          variants={fadeUpVariants}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          Hi, I'm Selva Kumaran.<br/>Full-Stack Developer & Designer.
        </motion.h1>

        <motion.p 
          className="agency-subtext"
          initial="hidden"
          animate="visible"
          variants={fadeUpVariants}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
        >
          I build high-performance full-stack web applications, intuitive digital experiences, and scalable solutions tailored for modern businesses.
        </motion.p>



        {/* Premium Trust Metrics */}
        <motion.div 
          className="trust-metrics"
          initial="hidden"
          animate="visible"
          variants={fadeUpVariants}
          transition={{ duration: 0.6, delay: 0.5, ease: "easeOut" }}
        >
          <div className="metric">
            <span className="metric-value">Available</span>
            <span className="metric-label">Status</span>
          </div>
          <div className="metric-divider"></div>
          <div className="metric">
            <span className="metric-value">5+</span>
            <span className="metric-label">Projects Built</span>
          </div>
        </motion.div>

        {/* Bento Grid Features */}
        <motion.div 
          className="bento-grid"
          variants={gridVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div className="bento-card bento-blue" variants={cardVariants}>
            <div className="bento-icon-wrapper blue"><Sparkles size={22} /></div>
            <h3>Passionate Learner</h3>
            <p>Constantly exploring new web technologies and modern frameworks to stay ahead of the curve.</p>
          </motion.div>
          <motion.div className="bento-card bento-amber" variants={cardVariants}>
            <div className="bento-icon-wrapper amber"><Zap size={22} /></div>
            <h3>Full-Stack Ready</h3>
            <p>Capable of building complete applications from responsive front-ends to scalable databases.</p>
          </motion.div>
          <motion.div className="bento-card bento-green" variants={cardVariants}>
            <div className="bento-icon-wrapper green"><ShieldCheck size={22} /></div>
            <h3>Problem Solver</h3>
            <p>Dedicated to writing clean, maintainable, and efficient code to solve real-world problems.</p>
          </motion.div>
        </motion.div>

      </div>
    </div>
  );
};

export default AgencyHero;
