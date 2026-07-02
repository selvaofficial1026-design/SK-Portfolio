import React from 'react';
import { motion } from 'framer-motion';
import './AnimatedBoy.css';

const AnimatedBoy = ({ step }) => {
  return (
    <div className="animated-boy-wrapper">
       {/* Shadow */}
       <motion.div 
         className="boy-shadow"
         animate={{ scale: step >= 4 ? 1.1 : 1, opacity: step >= 2 ? 0.2 : 0 }}
       />

       {/* Character Body */}
       <motion.div 
         className="boy-character"
         initial={{ y: 250, opacity: 0 }}
         animate={{ y: step >= 2 ? 0 : 250, opacity: step >= 2 ? 1 : 0 }}
         transition={{ type: "spring", stiffness: 70, damping: 15 }}
       >
          <div className="boy-head">
             <div className="hair"></div>
             <div className="boy-face">
                <div className="boy-eyes">
                  <motion.div 
                    className="eye"
                    animate={{ scaleY: [1, 1, 0.1, 1, 1] }}
                    transition={{ repeat: Infinity, duration: 4, times: [0, 0.9, 0.95, 0.98, 1] }}
                  />
                  <motion.div 
                    className="eye"
                    animate={{ scaleY: [1, 1, 0.1, 1, 1] }}
                    transition={{ repeat: Infinity, duration: 4, times: [0, 0.9, 0.95, 0.98, 1] }}
                  />
                </div>
                <div className="boy-mouth" />
             </div>
          </div>
          
          <div className="boy-torso">
             <div className="t-shirt-logo">B</div>
             {/* Left Arm (Waving) */}
             <motion.div 
               className="boy-arm arm-left"
               animate={{ 
                 rotateZ: step === 3 ? [0, -40, 20, -40, 20, 0] : 0,
               }}
               transition={{ duration: 1.5, ease: "easeInOut" }}
               style={{ transformOrigin: "top right" }}
             >
                <div className="sleeve"></div>
             </motion.div>
             
             {/* Right Arm (Pointing Down) */}
             <motion.div 
               className="boy-arm arm-right"
               animate={{ 
                 rotateZ: step >= 4 ? 160 : 0, 
                 y: step >= 4 ? [0, 10, 0] : 0 
               }}
               transition={{ 
                 rotateZ: { type: "spring", stiffness: 100 },
                 y: { repeat: Infinity, duration: 1, delay: 0.5 }
               }}
               style={{ transformOrigin: "top left" }}
             >
                <div className="sleeve"></div>
                {step >= 4 && <div className="finger-point" />}
             </motion.div>
          </div>

          <div className="boy-legs">
             <div className="leg">
               <div className="shoe"></div>
             </div>
             <div className="leg">
               <div className="shoe"></div>
             </div>
          </div>
       </motion.div>

       {/* Speech Bubble */}
       {step >= 3 && (
          <motion.div 
            className="speech-bubble"
            initial={{ opacity: 0, scale: 0.5, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 120 }}
          >
            {step === 3 ? "Hi! 👋" : "Scroll Down! 👇"}
          </motion.div>
       )}
    </div>
  );
};

export default AnimatedBoy;
