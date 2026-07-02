import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, ArrowRight, CheckCircle, AlertCircle, Loader } from 'lucide-react';
import emailjs from '@emailjs/browser';
import './Contact.css';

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

const Contact = () => {
  const formRef = useRef();
  const [status, setStatus] = useState('idle'); // idle | sending | success | error

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');

    // Get and sanitize form values before sending
    const formData = new FormData(formRef.current);
    const safeName  = sanitize(formData.get('from_name')  || '');
    const safeEmail = sanitize(formData.get('from_email') || '');
    const safeMsg   = sanitize(formData.get('message')    || '');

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
      formRef.current.reset();
      // Reset to idle after 4s
      setTimeout(() => setStatus('idle'), 4000);
    } catch (err) {
      console.error('EmailJS Error:', err);
      setStatus('error');
      setTimeout(() => setStatus('idle'), 4000);
    }
  };

  return (
    <section id="contact" className="contact-section container">
      <div className="contact-grid">
        <motion.div
          className="contact-info"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="gradient-text">Let's Build Something Extraordinary.</h2>
          <p>Let's collaborate and take your digital presence to the next level.</p>
          <div className="contact-method">
            <Mail className="accent-text" />
            <span>hello@selvafolio.com</span>
          </div>
        </motion.div>

        <motion.form
          ref={formRef}
          className="contact-form glass"
          onSubmit={handleSubmit}
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="form-group">
            {/* name must match EmailJS template variable: {{from_name}} */}
            <input
              type="text"
              name="from_name"
              placeholder="Your Name"
              required
              disabled={status === 'sending'}
            />
          </div>
          <div className="form-group">
            {/* name must match EmailJS template variable: {{from_email}} */}
            <input
              type="email"
              name="from_email"
              placeholder="Your Email"
              required
              disabled={status === 'sending'}
            />
          </div>
          <div className="form-group">
            {/* name must match EmailJS template variable: {{message}} */}
            <textarea
              name="message"
              placeholder="Tell us about your project"
              rows="4"
              required
              disabled={status === 'sending'}
            />
          </div>

          {status === 'success' && (
            <div className="contact-status contact-status--success" role="status" aria-live="polite">
              <CheckCircle size={18} aria-hidden="true" />
              Message sent! We'll get back to you soon.
            </div>
          )}
          {status === 'error' && (
            <div className="contact-status contact-status--error" role="alert" aria-live="assertive">
              <AlertCircle size={18} aria-hidden="true" />
              Something went wrong. Please try again.
            </div>
          )}

          <button
            type="submit"
            className="submit-btn"
            disabled={status === 'sending' || status === 'success'}
            aria-label={status === 'sending' ? 'Sending message…' : status === 'success' ? 'Message sent' : 'Send message'}
          >
            {status === 'sending' ? (
              <>
                <Loader size={18} className="spin-icon" /> Sending…
              </>
            ) : status === 'success' ? (
              <>
                <CheckCircle size={18} /> Sent!
              </>
            ) : (
              <>
                Send Message <ArrowRight size={20} />
              </>
            )}
          </button>
        </motion.form>
      </div>

      <footer className="footer">
        <p>&copy; {new Date().getFullYear()} Selva Kumaran's Portfolio. All rights reserved.</p>
      </footer>
    </section>
  );
};

export default Contact;
