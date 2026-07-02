import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Database, Server, Component, Hexagon, Wind, Terminal, Box, Cloud, GitBranch, Cpu, Lock, Layers } from 'lucide-react';
import './SkillsTicker.css';

const ROW1 = [
  { name: 'React',       icon: Component,  color: '#61DAFB', glow: 'rgba(97,218,251,0.5)',  class: 'item-react'   },
  { name: 'Node.js',     icon: Hexagon,    color: '#68A063', glow: 'rgba(104,160,99,0.5)', class: 'item-node'    },
  { name: 'MongoDB',     icon: Database,   color: '#10B981', glow: 'rgba(16,185,129,0.5)', class: 'item-mongodb' },
  { name: 'Express.js',  icon: Server,     color: '#e87b38', glow: 'rgba(232,123,56,0.5)', class: 'item-express' },
  { name: 'TypeScript',  icon: Cpu,        color: '#3178C6', glow: 'rgba(49,120,198,0.5)', class: 'item-ts'      },
  { name: 'Figma',       icon: Layers,     color: '#A259FF', glow: 'rgba(162,89,255,0.5)', class: 'item-figma'   },
];

const ROW2 = [
  { name: 'AWS',          icon: Cloud,      color: '#F59E0B', glow: 'rgba(245,158,11,0.5)', class: 'item-aws'    },
  { name: 'Docker',       icon: Box,        color: '#2496ED', glow: 'rgba(36,150,237,0.5)', class: 'item-docker' },
  { name: 'Git',          icon: GitBranch,  color: '#F97316', glow: 'rgba(249,115,22,0.5)', class: 'item-git'    },
  { name: 'Cybersecurity',icon: Lock,       color: '#EF4444', glow: 'rgba(239,68,68,0.5)',  class: 'item-sec'    },
  { name: 'Next.js',      icon: Wind,       color: '#000000', glow: 'rgba(80,80,80,0.5)',   class: 'item-next'   },
  { name: 'CI / CD',      icon: Terminal,   color: '#8B5CF6', glow: 'rgba(139,92,246,0.5)', class: 'item-cicd'   },
];

const TickerItem = ({ tech }) => {
  const [hovered, setHovered] = useState(false);
  const [burst, setBurst] = useState(false);

  const handleHover = () => {
    setHovered(true);
    setBurst(true);
    setTimeout(() => setBurst(false), 600);
  };

  return (
    <motion.div
      className={`skills-ticker-item ${tech.class}`}
      onMouseEnter={handleHover}
      onMouseLeave={() => setHovered(false)}
      animate={hovered ? { scale: 1.12, y: -4 } : { scale: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 400, damping: 20 }}
    >
      {/* Particle burst on hover */}
      <AnimatePresence>
        {burst && [0,1,2,3,4,5].map(i => (
          <motion.div
            key={i}
            className="particle"
            initial={{ opacity: 1, x: 0, y: 0, scale: 1 }}
            animate={{
              opacity: 0,
              x: Math.cos((i / 6) * Math.PI * 2) * 30,
              y: Math.sin((i / 6) * Math.PI * 2) * 30,
              scale: 0,
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            style={{ background: tech.color }}
          />
        ))}
      </AnimatePresence>

      {/* Icon with glow ring */}
      <motion.div
        className="skills-icon-box"
        animate={hovered ? {
          boxShadow: `0 0 0 6px ${tech.glow}, 0 0 20px ${tech.glow}`,
          backgroundColor: `${tech.color}18`,
        } : {
          boxShadow: '0 0 0 0px transparent',
          backgroundColor: 'transparent',
        }}
        transition={{ duration: 0.3 }}
        style={{ borderRadius: '12px', padding: '6px' }}
      >
        <tech.icon size={26} color={hovered ? tech.color : '#64748B'} strokeWidth={1.8} />
      </motion.div>

      {/* Label with color slide */}
      <span
        className="skills-label"
        style={{
          color: hovered ? tech.color : '#0F172A',
          textShadow: hovered ? `0 0 20px ${tech.glow}` : 'none',
          transition: 'color 0.3s, text-shadow 0.3s',
        }}
      >
        {tech.name}
      </span>

      {/* Dot separator */}
      <span className="ticker-dot" style={{ background: hovered ? tech.color : '#CBD5E1' }} />
    </motion.div>
  );
};

const SkillsTicker = () => {
  const row1 = [...ROW1, ...ROW1, ...ROW1];
  const row2 = [...ROW2, ...ROW2, ...ROW2];

  return (
    <div className="skills-ticker-window">
      <div className="skills-ticker-wrapper">

        {/* Headline */}
        <div className="skills-ticker-headline">
          <span className="headline-dot" />
          My Core Technology Stack
          <span className="headline-dot" />
        </div>

        {/* Row 1 — scrolls LEFT */}
        <div className="ticker-row-mask">
          <div className="skills-ticker-track track-left">
            {row1.map((tech, i) => (
              <TickerItem key={`r1-${i}`} tech={tech} />
            ))}
          </div>
        </div>

        {/* Row 2 — scrolls RIGHT (opposite) */}
        <div className="ticker-row-mask" style={{ marginTop: '20px' }}>
          <div className="skills-ticker-track track-right">
            {row2.map((tech, i) => (
              <TickerItem key={`r2-${i}`} tech={tech} />
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default SkillsTicker;
