import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, GraduationCap, Award, X } from 'lucide-react';
import './CoreSolutions.css';

const EDUCATION_DATA = [
  {
    degree: 'B.Tech in Artificial Intelligence & Data Science',
    institution: 'Dhanalakshmi Srinivasan University, Tiruchirappalli',
    year: '2024 - 2028',
  },
  {
    degree: 'Higher Secondary Education',
    institution: 'Ramco Vidya Mandir Sr. Sec. School, Ariyalur',
    year: '2012 - 2023',
  }
];

const CERTIFICATE_DATA = [
  {
    id: 1,
    title: 'VDart On-The-Job Training - Full Stack Developer (Sep - Oct 2025)',
    image: '/images/cert_1.jpeg'
  },
  {
    id: 2,
    title: 'NPTEL Online Certification - Deep Learning (IIT Ropar, Jul - Oct 2025)',
    image: '/images/cert_2.jpeg'
  },
  {
    id: 3,
    title: 'NPTEL Online Certification - Cloud Computing (Jan - Apr 2026)',
    image: '/images/cert_3.jpeg'
  }
];

const CoreSolutions = () => {
  const [openCert, setOpenCert] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);

  const toggleCert = (id) => {
    setOpenCert(openCert === id ? null : id);
  };

  return (
    <div className="solutions-app-window">
      <div className="solutions-header-container">
        <motion.span
          className="solutions-category"
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
        >
          Education & Certifications
        </motion.span>
        <motion.h2
          className="solutions-title"
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }}
        >
          My Academic Journey & Credentials.
        </motion.h2>
        <motion.p
          className="solutions-description"
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }}
        >
          A showcase of my educational background and professional certifications.
        </motion.p>
      </div>

      <div className="edu-cert-container">
        {/* Education Timeline */}
        <motion.div 
          className="edu-section"
          initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.3 }}
        >
          <h3 className="section-heading"><GraduationCap className="heading-icon" /> Education</h3>
          <div className="timeline">
            {EDUCATION_DATA.map((item, i) => (
              <div className="timeline-item" key={i}>
                <div className="timeline-dot"></div>
                <div className="timeline-content">
                  <span className="timeline-year">{item.year}</span>
                  <h4 className="timeline-degree">{item.degree}</h4>
                  <p className="timeline-inst">{item.institution}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Certificates Accordion */}
        <motion.div 
          className="cert-section"
          initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h3 className="section-heading"><Award className="heading-icon" /> Certifications</h3>
          <div className="accordion">
            {CERTIFICATE_DATA.map((cert) => (
              <div className="accordion-item" key={cert.id}>
                <div 
                  className={`accordion-header ${openCert === cert.id ? 'active' : ''}`} 
                  onClick={() => toggleCert(cert.id)}
                >
                  <span className="accordion-title">{cert.title}</span>
                  <ChevronDown className={`accordion-icon ${openCert === cert.id ? 'open' : ''}`} />
                </div>
                <AnimatePresence>
                  {openCert === cert.id && (
                    <motion.div 
                      className="accordion-body"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="cert-image-wrapper">
                        <img 
                          src={cert.image} 
                          alt={cert.title} 
                          className="cert-img" 
                          onClick={() => setSelectedImage(cert.image)}
                        />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div 
            className="lightbox-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
          >
            <div className="lightbox-close" onClick={() => setSelectedImage(null)}>
              <X size={28} color="#fff" />
            </div>
            <motion.img 
              src={selectedImage} 
              alt="Certificate Fullscreen" 
              className="lightbox-img"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default CoreSolutions;
