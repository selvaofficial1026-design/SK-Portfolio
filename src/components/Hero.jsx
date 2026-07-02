import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Wifi, Battery, User, Code2, GraduationCap, FolderOpen, Mail, X } from 'lucide-react';
import AgencyHero from './AgencyHero';
import SkillsTicker from './SkillsTicker';
import CoreSolutions from './CoreSolutions';
import Projects from './Projects';
import ProjectConfigurator from './ProjectConfigurator';
import SelvaLogo from './SelvaLogo';
import DesktopWidget from './DesktopWidget';
import SectionLoader from './SectionLoader';
import './Hero.css';

const Hero = () => {
  const [step, setStep] = useState(0);
  const [isBooted, setIsBooted] = useState(false);
  const [currentDate, setCurrentDate] = useState('');
  const [currentTimeOnly, setCurrentTimeOnly] = useState('');
  const [activeTooltipIndex, setActiveTooltipIndex] = useState(-1);
  const [activeApp, setActiveApp] = useState(null);

  useEffect(() => {
    const timers = [];
    
    // Show closed laptop with logo for 1.5 seconds, then open it with a realistic bounce.
    timers.push(setTimeout(() => setStep(1), 1500)); 

    // Boot screen finishes loading after 3 seconds
    timers.push(setTimeout(() => setIsBooted(true), 4500));

    // After boot (4500), terminal animation starts. It takes ~2.5s to finish.
    // So dock guided tour starts around 7.5s.
    timers.push(setTimeout(() => setActiveTooltipIndex(0), 7500));
    timers.push(setTimeout(() => setActiveTooltipIndex(1), 8500));
    timers.push(setTimeout(() => setActiveTooltipIndex(2), 9500));
    timers.push(setTimeout(() => setActiveTooltipIndex(3), 10500));
    timers.push(setTimeout(() => setActiveTooltipIndex(4), 11500)); 
    timers.push(setTimeout(() => setActiveTooltipIndex(-1), 12500)); 

    // Social media guided tour has been removed as per user request

    // Update time for the Mac menu bar
    const updateTime = () => {
      const now = new Date();
      const dateOptions = { weekday: 'short', month: 'short', day: 'numeric' };
      setCurrentDate(now.toLocaleDateString('en-US', dateOptions).replace(',', '  '));
      
      const timeOptions = { hour: 'numeric', minute: '2-digit' };
      setCurrentTimeOnly(now.toLocaleTimeString('en-US', timeOptions));
    };
    
    updateTime();
    const interval = setInterval(updateTime, 60000); // Update every minute (HH:MM display only)
    
    return () => {
      timers.forEach(clearTimeout);
      clearInterval(interval);
    };
  }, []);

  return (
    <section className="hero-section">
      <div className="laptop-wrapper">
        <div className="laptop-3d">
          
          <motion.div 
            className="lid"
            initial={{ rotateX: 90 }} 
            animate={{ rotateX: step >= 1 ? 0 : 90 }}
            transition={{ duration: 2.2, ease: [0.175, 0.885, 0.32, 1.05] }} // Smooth, heavy, realistic open
          >
            {/* BACK COVER */}
            <div className="lid-back">
               <div className="logo-container">
                 <SelvaLogo width="200" />
               </div>
               <div className="lid-back-reflection"></div>
            </div>
            
            {/* FRONT SCREEN */}
            <div className="lid-front">
               {/* Camera dot */}
               <div className="webcam"></div>
               
               <div className="screen mac-ui">
                 
                 {/* Boot Screen */}
                 <AnimatePresence>
                   {step >= 1 && !isBooted && (
                     <motion.div 
                       className="boot-screen"
                       initial={{ opacity: 0 }}
                       animate={{ opacity: 1 }}
                       exit={{ opacity: 0 }}
                       transition={{ duration: 0.5 }}
                     >
                       <div className="boot-logo" style={{ display: 'flex', justifyContent: 'center', marginBottom: '20px' }}>
                         <SelvaLogo width="250" isLight={true} />
                       </div>
                       <div className="boot-progress-bar">
                         <motion.div 
                           className="boot-progress-fill"
                           initial={{ width: "0%" }}
                           animate={{ width: "100%" }}
                           transition={{ duration: 2.5, ease: "easeInOut" }}
                         />
                       </div>
                     </motion.div>
                   )}
                 </AnimatePresence>

                 {/* Desktop UI */}
                 <AnimatePresence>
                   {isBooted && (
                     <motion.div 
                       className="desktop-ui"
                       initial={{ opacity: 0 }}
                       animate={{ opacity: 1 }}
                       transition={{ duration: 1 }}
                     >
                       {/* Mac Menu Bar */}
                       <div className="mac-menu-bar">
                          <div className="menu-left">
                             <div className="menu-item-wrapper">
                               <div className="top-tooltip">Instagram</div>
                               <a href="https://www.instagram.com/_.selvah__?igsh=aGhuNXEzY3d4Zjcw" target="_blank" rel="noopener noreferrer" className="menu-item" style={{display: 'flex', alignItems: 'center', cursor: 'pointer', textDecoration: 'none'}}>
                                 <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="url(#ig-grad)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                   <defs>
                                     <linearGradient id="ig-grad" x1="0.2" y1="0.8" x2="0.8" y2="0.2">
                                       <stop offset="0%" stopColor="#f09433"/><stop offset="30%" stopColor="#e6683c"/><stop offset="60%" stopColor="#dc2743"/><stop offset="100%" stopColor="#bc1888"/>
                                     </linearGradient>
                                   </defs>
                                   <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                                   <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                                   <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                                 </svg>
                               </a>
                             </div>
                             <div className="menu-item-wrapper">
                               <div className="top-tooltip">LinkedIn</div>
                               <a href="https://www.linkedin.com/in/selvakumaran-dev?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank" rel="noopener noreferrer" className="menu-item" style={{display: 'flex', alignItems: 'center', cursor: 'pointer', textDecoration: 'none'}}>
                                 <svg width="16" height="16" viewBox="0 0 24 24" fill="#0A66C2"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                               </a>
                             </div>
                             <div className="menu-item-wrapper">
                               <div className="top-tooltip">WhatsApp</div>
                               <a href="https://wa.me/918668102797" target="_blank" rel="noopener noreferrer" className="menu-item" style={{display: 'flex', alignItems: 'center', cursor: 'pointer', textDecoration: 'none'}}>
                                 <svg width="17" height="17" viewBox="0 0 24 24" fill="#25D366"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.888-.788-1.488-1.761-1.663-2.06-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/></svg>
                               </a>
                             </div>
                           </div>
                           <div className="menu-right">
                            <Wifi size={13} className="hide-on-mobile" />
                            <Search size={13} className="hide-on-mobile" />
                            <Battery size={13} className="hide-on-mobile" />
                            <span><span className="hide-on-mobile">{currentDate}  </span>{currentTimeOnly}</span>
                          </div>
                        </div>

                       {/* Desktop Widget — VS Code style */}
                        <motion.div
                          className={`desktop-logo-center ${activeApp ? 'terminal-hidden' : ''}`}
                          initial={{ opacity: 0, scale: 0.92, y: 20 }}
                          animate={{ opacity: 1, scale: 1, y: 0 }}
                          transition={{ delay: 0.5, duration: 0.7, ease: [0.22,1,0.36,1] }}
                          style={{
                            position: 'absolute',
                            top: '0', left: '0', right: '0', bottom: '0',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            pointerEvents: 'none'
                          }}
                        >
                          <DesktopWidget />
                        </motion.div>

                       {/* Agency App Window */}
                       <AnimatePresence>
                         {activeApp === 'hero' && (
                           <motion.div 
                             className="mac-os-window"
                             initial={{ opacity: 0, scale: 0.9, y: 50 }}
                             animate={{ opacity: 1, scale: 1, y: 0 }}
                             exit={{ opacity: 0, scale: 0.9, y: 20 }}
                             transition={{ duration: 0.3, type: "spring", stiffness: 300, damping: 25 }}
                           >
                             <div className="mac-os-window-header">
                                <div className="window-controls">
                                  <div className="dot red" onClick={() => setActiveApp(null)} style={{cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                                    <X size={8} strokeWidth={3} color="#7b0000" />
                                  </div>
                                  <div className="dot yellow"></div>
                                  <div className="dot green"></div>
                                </div>
                                <div className="window-title">Selva Kumaran's Portfolio — About Me</div>
                                <div 
                                  className="window-close-right" 
                                  onClick={() => setActiveApp(null)}
                                  title="Close App"
                                  style={{
                                    position: 'absolute',
                                    right: '12px',
                                    cursor: 'pointer',
                                    color: '#64748B',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    padding: '4px',
                                    borderRadius: '4px',
                                    transition: 'background 0.2s'
                                  }}
                                  onMouseOver={(e) => e.currentTarget.style.background = '#e2e8f0'}
                                  onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}
                                >
                                  <X size={18} />
                                </div>
                             </div>
                             <div className="mac-os-window-body">
                               <SectionLoader key={`hero-${activeApp}`}>
                                 <AgencyHero />
                               </SectionLoader>
                             </div>
                           </motion.div>
                         )}
                       </AnimatePresence>

                       {/* Skills Ticker App Window */}
                       <AnimatePresence>
                         {activeApp === 'skills' && (
                           <motion.div 
                             className="mac-os-window"
                             initial={{ opacity: 0, scale: 0.9, y: 50 }}
                             animate={{ opacity: 1, scale: 1, y: 0 }}
                             exit={{ opacity: 0, scale: 0.9, y: 20 }}
                             transition={{ duration: 0.3, type: "spring", stiffness: 300, damping: 25 }}
                           >
                             <div className="mac-os-window-header">
                                <div className="window-controls">
                                  <div className="dot red" onClick={() => setActiveApp(null)} style={{cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                                    <X size={8} strokeWidth={3} color="#7b0000" />
                                  </div>
                                  <div className="dot yellow"></div>
                                  <div className="dot green"></div>
                                </div>
                                <div className="window-title">Selva Kumaran's Portfolio — My Skills</div>
                                <div 
                                  className="window-close-right" 
                                  onClick={() => setActiveApp(null)}
                                  title="Close App"
                                  style={{
                                    position: 'absolute', right: '12px', cursor: 'pointer', color: '#64748B', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '4px', borderRadius: '4px', transition: 'background 0.2s'
                                  }}
                                  onMouseOver={(e) => e.currentTarget.style.background = '#e2e8f0'}
                                  onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}
                                >
                                  <X size={18} />
                                </div>
                             </div>
                             <div className="mac-os-window-body">
                               <SectionLoader key={`skills-${activeApp}`}>
                                 <SkillsTicker />
                               </SectionLoader>
                             </div>
                           </motion.div>
                         )}
                       </AnimatePresence>

                       {/* Core Solutions App Window */}
                       <AnimatePresence>
                         {activeApp === 'solutions' && (
                           <motion.div 
                             className="mac-os-window"
                             initial={{ opacity: 0, scale: 0.9, y: 50 }}
                             animate={{ opacity: 1, scale: 1, y: 0 }}
                             exit={{ opacity: 0, scale: 0.9, y: 20 }}
                             transition={{ duration: 0.3, type: "spring", stiffness: 300, damping: 25 }}
                           >
                             <div className="mac-os-window-header">
                                <div className="window-controls">
                                  <div className="dot red" onClick={() => setActiveApp(null)} style={{cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                                    <X size={8} strokeWidth={3} color="#7b0000" />
                                  </div>
                                  <div className="dot yellow"></div>
                                  <div className="dot green"></div>
                                </div>
                                <div className="window-title">Selva Kumaran's Portfolio — Education & Certs</div>
                                <div 
                                  className="window-close-right" 
                                  onClick={() => setActiveApp(null)}
                                  title="Close App"
                                  style={{
                                    position: 'absolute', right: '12px', cursor: 'pointer', color: '#64748B', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '4px', borderRadius: '4px', transition: 'background 0.2s'
                                  }}
                                  onMouseOver={(e) => e.currentTarget.style.background = '#e2e8f0'}
                                  onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}
                                >
                                  <X size={18} />
                                </div>
                             </div>
                             <div className="mac-os-window-body">
                               <SectionLoader key={`solutions-${activeApp}`}>
                                 <CoreSolutions />
                               </SectionLoader>
                             </div>
                           </motion.div>
                         )}
                       </AnimatePresence>

                       {/* Past Projects App Window */}
                       <AnimatePresence>
                         {activeApp === 'projects' && (
                           <motion.div 
                             className="mac-os-window"
                             initial={{ opacity: 0, scale: 0.9, y: 50 }}
                             animate={{ opacity: 1, scale: 1, y: 0 }}
                             exit={{ opacity: 0, scale: 0.9, y: 20 }}
                             transition={{ duration: 0.3, type: "spring", stiffness: 300, damping: 25 }}
                           >
                             <div className="mac-os-window-header">
                                <div className="window-controls">
                                  <div className="dot red" onClick={() => setActiveApp(null)} style={{cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                                    <X size={8} strokeWidth={3} color="#7b0000" />
                                  </div>
                                  <div className="dot yellow"></div>
                                  <div className="dot green"></div>
                                </div>
                                <div className="window-title">Selva Kumaran's Portfolio — Projects</div>
                                <div 
                                  className="window-close-right" 
                                  onClick={() => setActiveApp(null)}
                                  title="Close App"
                                  style={{
                                    position: 'absolute', right: '12px', cursor: 'pointer', color: '#64748B', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '4px', borderRadius: '4px', transition: 'background 0.2s'
                                  }}
                                  onMouseOver={(e) => e.currentTarget.style.background = '#e2e8f0'}
                                  onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}
                                >
                                  <X size={18} />
                                </div>
                             </div>
                             <div className="mac-os-window-body" style={{ padding: 0 }}>
                               <SectionLoader key={`projects-${activeApp}`}>
                                 <Projects />
                               </SectionLoader>
                             </div>
                           </motion.div>
                         )}
                       </AnimatePresence>

                       {/* Project Configurator App Window */}
                       <AnimatePresence>
                         {activeApp === 'configurator' && (
                           <motion.div 
                             className="mac-os-window"
                             initial={{ opacity: 0, scale: 0.9, y: 50 }}
                             animate={{ opacity: 1, scale: 1, y: 0 }}
                             exit={{ opacity: 0, scale: 0.9, y: 20 }}
                             transition={{ duration: 0.3, type: "spring", stiffness: 300, damping: 25 }}
                           >
                             <div className="mac-os-window-header">
                                <div className="window-controls">
                                  <div className="dot red" onClick={() => setActiveApp(null)} style={{cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                                    <X size={8} strokeWidth={3} color="#7b0000" />
                                  </div>
                                  <div className="dot yellow"></div>
                                  <div className="dot green"></div>
                                </div>
                                <div className="window-title">Selva Kumaran's Portfolio — Contact Me</div>
                                <div 
                                  className="window-close-right" 
                                  onClick={() => setActiveApp(null)}
                                  title="Close App"
                                  style={{
                                    position: 'absolute', right: '12px', cursor: 'pointer', color: '#64748B', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '4px', borderRadius: '4px', transition: 'background 0.2s'
                                  }}
                                  onMouseOver={(e) => e.currentTarget.style.background = '#e2e8f0'}
                                  onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}
                                >
                                  <X size={18} />
                                </div>
                             </div>
                             <div className="mac-os-window-body">
                               <SectionLoader key={`cfg-${activeApp}`}>
                                 <ProjectConfigurator />
                               </SectionLoader>
                             </div>
                           </motion.div>
                         )}
                       </AnimatePresence>

                       {/* Mac Dock */}
                       <div className="mac-dock glass-dock">
                         <motion.div className="dock-icon-wrapper" initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 1.5, type: "spring", stiffness: 200, damping: 15 }}>
                           <div className={`dock-tooltip ${activeTooltipIndex === 0 ? 'force-show' : ''}`}>About Me</div>
                           <div 
                             className={`dock-icon hero-icon ${activeTooltipIndex === 0 ? 'force-hover' : ''}`}
                             onClick={() => setActiveApp('hero')}
                           >
                             <User size={22} color="#fff" />
                           </div>
                         </motion.div>
                         <motion.div className="dock-icon-wrapper" initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 1.7, type: "spring", stiffness: 200, damping: 15 }}>
                           <div className={`dock-tooltip ${activeTooltipIndex === 1 ? 'force-show' : ''}`}>My Skills</div>
                           <div 
                             className={`dock-icon skills-icon ${activeTooltipIndex === 1 ? 'force-hover' : ''}`}
                             onClick={() => setActiveApp('skills')}
                           >
                             <Code2 size={22} color="#fff" />
                           </div>
                         </motion.div>
                         <motion.div className="dock-icon-wrapper" initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 1.9, type: "spring", stiffness: 200, damping: 15 }}>
                           <div className={`dock-tooltip ${activeTooltipIndex === 2 ? 'force-show' : ''}`}>Education & Certs</div>
                           <div 
                             className={`dock-icon solutions-icon ${activeTooltipIndex === 2 ? 'force-hover' : ''}`}
                             onClick={() => setActiveApp('solutions')}
                           >
                             <GraduationCap size={22} color="#fff" />
                           </div>
                         </motion.div>
                         <motion.div className="dock-icon-wrapper" initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 2.0, type: "spring", stiffness: 200, damping: 15 }}>
                            <div className={`dock-tooltip ${activeTooltipIndex === 3 ? 'force-show' : ''}`}>Past Projects</div>
                            <div 
                              className={`dock-icon projects-icon ${activeTooltipIndex === 3 ? 'force-hover' : ''}`}
                              onClick={() => setActiveApp('projects')}
                            >
                              <FolderOpen size={22} color="#fff" />
                            </div>
                          </motion.div>
                          <motion.div className="dock-divider" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 2.1 }}></motion.div>
                          <motion.div className="dock-icon-wrapper" initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 2.2, type: "spring", stiffness: 200, damping: 15 }}>
                            <div className={`dock-tooltip ${activeTooltipIndex === 4 ? 'force-show' : ''}`}>Contact Me</div>
                            <div 
                              className={`dock-icon config-icon ${activeTooltipIndex === 4 ? 'force-hover' : ''}`}
                              onClick={() => setActiveApp('configurator')}
                            >
                              <Mail size={22} color="#fff" />
                            </div>
                          </motion.div>
                       </div>
                     </motion.div>
                   )}
                 </AnimatePresence>

               </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
