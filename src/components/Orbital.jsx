import React from 'react';
import { motion } from 'framer-motion';
import { Globe, Palette, ShieldCheck, Zap } from 'lucide-react';

const Orbital = () => {
  const nodes = [
    { id: 1, name: "Web Dev", icon: Globe, color: "#16a34a", bg: "#dcfce7", angle: 315, track: "outer" }, // Top-Left (Green)
    { id: 2, name: "UI/UX", icon: Palette, color: "#9333ea", bg: "#f3e8ff", angle: 45, track: "outer" }, // Top-Right (Purple)
    { id: 3, name: "Security", icon: ShieldCheck, color: "#0284c7", bg: "#e0f2fe", angle: 135, track: "outer" }, // Bottom-Right (Blue)
    { id: 4, name: "Performance", icon: Zap, color: "#d97706", bg: "#fef3c7", angle: 225, track: "outer" }, // Bottom-Left (Orange)
  ];

  // Outer track diameter is 360px
  const outerDiameter = 360;

  return (
    <div 
      className="relative w-full h-[500px] flex items-center justify-center overflow-visible mt-8"
      style={{
        backgroundImage: 'radial-gradient(#cbd5e1 1px, transparent 1px)',
        backgroundSize: '24px 24px'
      }}
    >
      
      {/* Inner Track */}
      <div className="absolute w-[240px] h-[240px] rounded-full border border-dashed border-emerald-200/60 pointer-events-none"></div>

      {/* Outer Track */}
      <div className="absolute w-[360px] h-[360px] rounded-full border border-dashed border-emerald-200/60 pointer-events-none"></div>

      {/* Orbit System */}
      <div className="absolute pointer-events-none" style={{ width: outerDiameter, height: outerDiameter }}>
        {nodes.map((node) => (
          <div 
            key={node.id} 
            className="absolute inset-0 pointer-events-none" 
            style={{ transform: `rotate(${node.angle}deg)` }}
          >
            {/* Layer 1: The Invisible Arm */}
            <motion.div 
              className="absolute inset-0 pointer-events-none"
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 30, ease: "linear" }}
            >
              {/* Positioned at the very top of the track */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none flex flex-col items-center justify-center gap-2">
                {/* Layer 2: The Counter-Rotator */}
                <motion.div 
                  animate={{ rotate: -360 }}
                  transition={{ repeat: Infinity, duration: 30, ease: "linear" }}
                  className="pointer-events-none flex flex-col items-center"
                >
                  {/* Reverse the initial angle so it stands perfectly upright */}
                  <div style={{ transform: `rotate(-${node.angle}deg)` }} className="relative pointer-events-auto group flex flex-col items-center">
                    
                    {/* Square Rounded Icon Box */}
                    <div 
                      className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-transform duration-300 hover:scale-110 cursor-pointer`}
                      style={{ 
                        backgroundColor: node.bg,
                        color: node.color, 
                        boxShadow: `0 4px 15px ${node.color}20`,
                        border: `1px solid ${node.bg}`
                      }}
                    >
                      <node.icon size={22} strokeWidth={2} />
                    </div>

                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        ))}
      </div>

      {/* The Center Hub */}
      <div className="relative z-10 w-32 h-32 rounded-3xl bg-white shadow-[0_10px_40px_-10px_rgba(0,0,0,0.1)] border border-slate-100 flex items-center justify-center pointer-events-auto cursor-pointer">
        
        {/* Abstract 3D Gyroscope Core */}
        <div className="relative w-16 h-16 flex items-center justify-center" style={{ transformStyle: 'preserve-3d' }}>
          
          {/* Center Glowing Core */}
          <motion.div 
            className="absolute w-4 h-4 rounded-full bg-gradient-to-tr from-blue-600 to-purple-500 shadow-[0_0_20px_rgba(59,130,246,0.8)]"
            animate={{ scale: [1, 1.3, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          ></motion.div>

          {/* Ring 1 */}
          <motion.div 
            className="absolute w-full h-full rounded-full border-2 border-blue-500/60"
            animate={{ rotateX: 360, rotateY: 180 }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          />
          
          {/* Ring 2 */}
          <motion.div 
            className="absolute w-full h-full rounded-full border-2 border-purple-500/60"
            animate={{ rotateY: 360, rotateZ: 180 }}
            transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
          />
          
          {/* Ring 3 */}
          <motion.div 
            className="absolute w-full h-full rounded-full border-2 border-emerald-500/60"
            animate={{ rotateX: 180, rotateZ: 360 }}
            transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
          />
          
        </div>
      </div>

    </div>
  );
};

export default Orbital;
