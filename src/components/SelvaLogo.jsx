import React from 'react';

const SelvaLogo = ({ className = "", width = "200", height, isLight = false }) => {
  const mainColor = isLight ? "#ffffff" : "#0f172a";
  const accentColor = "#e87b38";
  
  return (
    <svg 
      className={className} 
      width={width} 
      height={height || (parseInt(width) * 0.22).toString()} 
      viewBox="0 0 850 180" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <style>
          {`
            .logo-name {
              font-family: 'Inter', 'Segoe UI', sans-serif;
              font-weight: 700;
              font-size: 72px;
              fill: ${mainColor};
              letter-spacing: -1.5px;
            }
            .logo-title {
              font-family: 'Inter', 'Segoe UI', sans-serif;
              font-weight: 400;
              font-size: 24px;
              fill: ${isLight ? '#94a3b8' : '#64748b'};
              letter-spacing: 6px;
              text-transform: uppercase;
            }
          `}
        </style>
      </defs>

      {/* Formal Geometric SK Monogram */}
      <g transform="translate(20, 30)">
        {/* Diamond Outer Frame */}
        <path 
          d="M 60 0 L 120 60 L 60 120 L 0 60 Z" 
          stroke={mainColor} 
          strokeWidth="6" 
          fill="none" 
        />
        {/* Inner geometric 'S' & 'K' elements */}
        <path 
          d="M 60 20 L 40 40 L 60 60 L 40 80 L 60 100" 
          stroke={accentColor} 
          strokeWidth="6" 
          strokeLinecap="square"
          strokeLinejoin="miter"
          fill="none" 
        />
        <path 
          d="M 60 20 L 80 40 L 60 60 L 80 80 L 60 100" 
          stroke={accentColor} 
          strokeWidth="6" 
          strokeLinecap="square"
          strokeLinejoin="miter"
          fill="none" 
        />
      </g>

      {/* Text Group */}
      <text x="180" y="100" className="logo-name">SELVA KUMARAN</text>
      <text x="185" y="145" className="logo-title">PORTFOLIO</text>
    </svg>
  );
};

export default SelvaLogo;
