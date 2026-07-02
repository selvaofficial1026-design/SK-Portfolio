import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, CheckCircle2, User, Mail, MessageSquare, Briefcase } from 'lucide-react';
import emailjs from '@emailjs/browser';
import './ProjectConfigurator.css';

// ─── EmailJS Config (set these in your .env file as VITE_ prefixed vars) ────
const EMAILJS_SERVICE_ID  = import.meta.env.VITE_EMAILJS_SERVICE_ID  || 'YOUR_SERVICE_ID';
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'YOUR_TEMPLATE_ID';
const EMAILJS_PUBLIC_KEY  = import.meta.env.VITE_EMAILJS_PUBLIC_KEY  || 'YOUR_PUBLIC_KEY';
// ─────────────────────────────────────────────────────────────────────────────

// Secure XSS strip — removes malicious HTML tags
const sanitize = (str) => {
  const doc = new DOMParser().parseFromString(str, 'text/html');
  return doc.body.textContent || "";
};

const ProjectConfigurator = () => {
  const formRef = useRef();
  const [status, setStatus] = useState('idle'); // 'idle', 'sending', 'success', 'error'
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    
    const safeName = sanitize(formData.name);
    const safeEmail = sanitize(formData.email);
    const safeMsg = sanitize(`Subject: ${formData.subject}\n\n${formData.message}`);

    if (!safeName || !safeEmail) {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 4000);
      return;
    }

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        { from_name: safeName, from_email: safeEmail, message: safeMsg },
        EMAILJS_PUBLIC_KEY
      );
      setStatus('success');
    } catch (err) {
      console.error('EmailJS Error:', err);
      setStatus('error');
      setTimeout(() => setStatus('idle'), 4000);
    }
  };

  const resetForm = () => {
    setFormData({ name: '', email: '', subject: '', message: '' });
    setStatus('idle');
  };

  return (
    <div className="contact-window">
      <div className="contact-layout">
        
        {/* LEFT PANEL */}
        <div className="contact-left">
          <div className="contact-brand">
            <span className="contact-mono">SELVA KUMARAN'S PORTFOLIO</span>
            <h1 className="contact-headline">Let's Build Something<br /><span className="contact-accent">Amazing Together</span></h1>
            <p className="contact-desc">Have a project in mind or just want to say hi? Fill out the form and I'll get back to you as soon as possible.</p>
          </div>

          <div className="contact-info-cards">
            <div className="info-card">
              <Mail className="info-icon" size={20} />
              <div>
                <h4>Email Me</h4>
                <p>hello@selvakumaran.com</p>
              </div>
            </div>
            <div className="info-card">
              <Briefcase className="info-icon" size={20} />
              <div>
                <h4>Open to Work</h4>
                <p>Available for freelance opportunities.</p>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT PANEL - FORM */}
        <div className="contact-right">
          <AnimatePresence mode="wait">
            {status === 'success' ? (
              <motion.div 
                key="success"
                className="contact-success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
              >
                <div className="success-icon-wrap">
                  <CheckCircle2 size={48} />
                </div>
                <h2>Message Sent!</h2>
                <p>Thank you for reaching out, {formData.name || 'friend'}. I will get back to you shortly.</p>
                <button className="contact-btn outline" onClick={resetForm}>Send Another Message</button>
              </motion.div>
            ) : (
              <motion.form 
                key="form"
                ref={formRef}
                className="contact-form"
                onSubmit={handleSubmit}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                <h2 className="form-title">Send a Message</h2>
                {status === 'error' && (
                  <div style={{ color: '#ef4444', marginBottom: '16px', fontSize: '0.9rem', fontWeight: 600 }}>
                    Something went wrong. Please try again.
                  </div>
                )}
                <div className="form-grid">
                  
                  <div className="input-group">
                    <label>Name</label>
                    <div className="input-wrap">
                      <User className="input-icon" size={18} />
                      <input 
                        type="text" 
                        name="name"
                        required 
                        value={formData.name}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  <div className="input-group">
                    <label>Email</label>
                    <div className="input-wrap">
                      <Mail className="input-icon" size={18} />
                      <input 
                        type="email" 
                        name="email"
                        required 
                        value={formData.email}
                        onChange={handleChange}
                      />
                    </div>
                  </div>
                </div>

                <div className="input-group">
                  <label>Subject</label>
                  <div className="input-wrap">
                    <MessageSquare className="input-icon" size={18} />
                    <input 
                      type="text" 
                      name="subject"
                      required 
                      value={formData.subject}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="input-group">
                  <label>Message</label>
                  <textarea 
                    name="message"
                    rows="5" 
                    required
                    value={formData.message}
                    onChange={handleChange}
                  ></textarea>
                </div>

                <button 
                  type="submit" 
                  className={`contact-btn ${status === 'sending' ? 'sending' : ''}`}
                  disabled={status === 'sending'}
                >
                  {status === 'sending' ? (
                    <span className="spin-icon"><Send size={18} /></span>
                  ) : (
                    <><Send size={18} /> Send Message</>
                  )}
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
};

export default ProjectConfigurator;
