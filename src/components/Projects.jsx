import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import './Projects.css';

const PROJECTS_DATA = [
  {
    id: 1,
    title: 'TrackX — Never Miss Your Bus Again',
    description: 'A real-time transit tracking application that provides live bus locations, accurate stop-by-stop ETAs, and precise schedule estimations to ensure a seamless commute.',
    image: '/images/project_1.png',
    glowColor: '#38bdf8', // Light Sky Blue
    tags: ['MongoDB', 'Express.js', 'React', 'Node.js'],
    deployLink: 'https://trackx-client.onrender.com/'
  },
  {
    id: 2,
    title: 'EventLens — AI-Powered Event Photography',
    description: 'An innovative platform utilizing facial recognition technology. Guests simply scan a QR code, snap a selfie, and instantly retrieve all their individual and group photos from the event gallery.',
    image: '/images/project_2.png',
    glowColor: '#c084fc', // Light Violet/Purple
    tags: ['MongoDB', 'Express.js', 'React', 'Node.js', 'Face Detection'],
    deployLink: 'https://eventlens-frontend.onrender.com/'
  },
  {
    id: 3,
    title: 'OpenAux — Crowdsourced Social Jukebox',
    description: 'A real-time collaborative music platform that transforms any venue into a democratic jukebox. Users can connect to a shared session, queue up tracks, and upvote their favorite songs to dynamically control the playlist.',
    image: '/images/project_3.png',
    glowColor: '#34d399', // Light Mint Green
    tags: ['MongoDB', 'Express.js', 'React', 'Node.js', 'WebSockets'],
    deployLink: 'https://openaux-client.onrender.com/'
  },
  {
    id: 4,
    title: 'Secure Era — Peer-to-Peer File Sharing',
    description: 'A privacy-first file sharing application utilizing WebRTC for direct peer-to-peer connections. Users can securely transfer media in real-time via room IDs, ensuring zero data retention on centralized servers.',
    image: '/images/project_4.png',
    glowColor: '#fb7185', // Light Rose/Red
    tags: ['React', 'Node.js', 'Express.js', 'WebRTC', 'P2P'],
    deployLink: 'https://secure-era-client.onrender.com/'
  },
  {
    id: 5,
    title: 'CodeClash — Real-Time Coding Battles',
    description: 'A competitive multiplayer coding platform where developers race to solve algorithms in real-time. Players can trigger disruptive "special powers" against opponents upon successful test completions, while a live spectator mode allows others to watch the battles unfold.',
    image: '/images/project_5.png',
    glowColor: '#facc15', // Vibrant Gold/Yellow
    tags: ['MongoDB', 'Express.js', 'React', 'Node.js', 'Socket.io'],
    deployLink: 'https://codeclash-client.onrender.com/'
  }
];

const Projects = () => {
  const handleMouseMove = (e, currentTarget) => {
    const rect = currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    currentTarget.style.setProperty('--mouse-x', `${x}px`);
    currentTarget.style.setProperty('--mouse-y', `${y}px`);
  };

  return (
    <div className="projects-container">
      <div className="projects-header">
        <motion.span 
          className="projects-mono"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          LATEST WORK
        </motion.span>
        <motion.h2 
          className="projects-title"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
        >
          Featured Projects
        </motion.h2>
        <motion.p 
          className="projects-subtitle"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
        >
          A collection of web applications I've built, showcasing my expertise in modern full-stack development.
        </motion.p>
      </div>

      <div className="projects-grid">
        {PROJECTS_DATA.map((project, index) => (
          <motion.div 
            key={project.id}
            className="project-card-wrapper"
            onMouseMove={(e) => handleMouseMove(e, e.currentTarget)}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + (index * 0.15), duration: 0.8, type: "spring", stiffness: 100, damping: 20 }}
          >
            <div className="project-card-glow" style={{ background: project.glowColor || 'var(--proj-orange)' }}></div>
            
            <div className="project-card">
              <div className="project-image-wrapper">
                <img src={project.image} alt={project.title} className="project-img" />
                <div className="project-overlay">
                  <div className="project-links">
                    <a href={project.deployLink} target="_blank" rel="noopener noreferrer" className="project-link-btn" title="View Live">
                      <ExternalLink size={20} />
                    </a>
                  </div>
                </div>
              </div>
              
              <div className="project-content">
                <h3 className="project-name">{project.title}</h3>
                <p className="project-desc">{project.description}</p>
                
                <div className="project-tags">
                  {project.tags.map((tag, i) => (
                    <span key={i} className="project-tag">{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Projects;
