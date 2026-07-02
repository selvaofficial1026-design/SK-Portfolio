import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SelvaLogo from './SelvaLogo';

/**
 * SectionLoader
 * Shows a brief branded loading screen when a mac-os-window section opens.
 * Props:
 *   duration  — ms to show loader before revealing children (default 1200)
 *   children  — the actual section content
 */
const SectionLoader = ({ children, duration = 1200 }) => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), duration);
    return () => clearTimeout(t);
  }, [duration]);

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>

      {/* ── Loader Overlay ── */}
      <AnimatePresence>
        {loading && (
          <motion.div
            key="loader"
            style={{
              position: 'absolute',
              inset: 0,
              background: '#ffffff',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 100,
              gap: 0,
            }}
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.4, 0, 0.2, 1] }}
          >
            {/* Logo */}
            <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 }}>
              <SelvaLogo width="180" isLight={false} />
            </motion.div>

            {/* Progress track */}
            <div
              style={{
                marginTop: 28,
                width: 140,
                height: 2,
                background: '#f0f0f0',
                borderRadius: 100,
                overflow: 'hidden',
              }}
            >
              <motion.div
                style={{
                  height: '100%',
                  background: '#1a1a1a',
                  borderRadius: 100,
                  transformOrigin: 'left center',
                }}
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{
                  duration: duration / 1000 - 0.15,
                  ease: [0.22, 1, 0.36, 1],
                }}
              />
            </div>

            {/* Label */}
            <motion.p
              style={{
                marginTop: 14,
                fontSize: 10,
                fontWeight: 600,
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: '#bbb',
                fontFamily: "'Inter', sans-serif",
              }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.4 }}
            >
              Loading…
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Actual Content (revealed after loader) ── */}
      <AnimatePresence>
        {!loading && (
          <motion.div
            key="content"
            style={{ width: '100%', height: '100%' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default SectionLoader;
