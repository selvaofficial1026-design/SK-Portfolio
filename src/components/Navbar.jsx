import React from 'react';
import { motion } from 'framer-motion';
import './Navbar.css';
import SelvaLogo from './SelvaLogo';

const Navbar = () => {
  return (
    <motion.nav 
      className="navbar glass"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, delay: 0.2 }}
    >
      <div className="nav-brand">
        <SelvaLogo width="160" />
      </div>
      <div className="nav-links">
        <a href="#services">Services</a>
        <a href="#portfolio">Portfolio</a>
        <a href="#contact">Contact</a>
      </div>
      <button className="contact-btn glass">Let's Talk</button>
    </motion.nav>
  );
};

export default Navbar;
