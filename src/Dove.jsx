import React from 'react';
import { motion } from 'framer-motion';

export default function Dove({ className, size = 64, flip = false }) {
  // Multi-layered vector illustration of a flying dove.
  // Wing groups are translated to shoulder coordinates and rotated around (0,0) locally,
  // which works consistently on all browsers without any layout distortion or shearing.
  return (
    <div 
      className={className} 
      style={{ 
        width: size, 
        height: size, 
        transform: flip ? "scaleX(-1)" : "none",
        display: "inline-block",
        filter: "drop-shadow(0 5px 10px rgba(0,0,0,0.12))"
      }}
    >
      <svg 
        viewBox="0 0 100 100" 
        className="w-full h-full" 
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Gradient to give soft shading to the dove body */}
          <linearGradient id="doveBodyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="75%" stopColor="#f1f5f9" />
            <stop offset="100%" stopColor="#cbd5e1" />
          </linearGradient>
        </defs>

        <g>
          {/* --- BACK WING GROUP (Behind body) --- */}
          {/* Translated to back shoulder (42, 45) */}
          <g transform="translate(42, 45)">
            <motion.g
              animate={{ rotate: [20, -32, 20] }}
              transition={{ 
                duration: 0.55, 
                repeat: Infinity, 
                ease: "easeInOut",
                delay: 0.08 
              }}
            >
              {/* Back wing shadow layer */}
              <path
                d="M 0,0 C -4,-12 -12,-20 -22,-18 C -14,-8 -6,-3 0,0 Z"
                fill="#94a3b8"
                opacity="0.45"
              />
              {/* Back wing main blade */}
              <path
                d="M 0,0 C -2,-15 -10,-25 -20,-22 C -14,-10 -6,-3 0,0 Z"
                fill="#cbd5e1"
                stroke="#94a3b8"
                strokeWidth="0.25"
              />
            </motion.g>
          </g>
          
          {/* --- TAIL FEATHERS --- */}
          {/* Multi-layered feathers for a premium vector feel */}
          <path
            d="M 28,53 C 21,56 12,65 6,72 C 11,68 19,60 28,55 Z"
            fill="#cbd5e1"
          />
          <path
            d="M 29,54 C 23,57 15,68 9,76 C 14,71 21,62 29,56 Z"
            fill="#e2e8f0"
          />
          <path
            d="M 30,55 C 25,58 17,70 13,80 C 16,74 23,64 30,57 Z"
            fill="#f1f5f9"
          />

          {/* --- DOVE BODY & HEAD --- */}
          {/* Fully redesigned organic profile with beautiful breast and belly curves */}
          <path
            d="M 28,53 C 34,50 46,44 56,45 C 62,46 66,40 69,37 C 71.5,34.5 73.5,34.5 74.5,35.5 C 75.5,36.5 74.5,38.5 72.5,40.5 C 69.5,44.5 65.5,50.5 57.5,53.5 C 49.5,56.5 38.5,58.5 28,57 Z"
            fill="url(#doveBodyGrad)"
            stroke="#94a3b8"
            strokeWidth="0.25"
          />
          
          {/* Golden Beak */}
          <path
            d="M 74.5,35.5 L 78,36.5 L 73.5,38 Z"
            fill="#eab308"
          />

          {/* Eye */}
          <circle cx="68.5" cy="39" r="0.75" fill="#334155" />

          {/* --- FRONT WING GROUP (In foreground) --- */}
          {/* Translated to front shoulder (48, 47) */}
          <g transform="translate(48, 47)">
            <motion.g
              animate={{ rotate: [-26, 26, -26] }}
              transition={{ 
                duration: 0.55, 
                repeat: Infinity, 
                ease: "easeInOut" 
              }}
            >
              {/* Front wing bottom feather shadow */}
              <path
                d="M 0,0 C -5,-15 -18,-24 -30,-20 C -20,-10 -10,-4 0,0 Z"
                fill="#cbd5e1"
              />
              {/* Front wing main blade */}
              <path
                d="M 0,0 C -3,-18 -12,-30 -25,-26 C -18,-12 -8,-4 0,0 Z"
                fill="#ffffff"
                stroke="#cbd5e1"
                strokeWidth="0.25"
              />
              {/* Front wing top cover feathers */}
              <path
                d="M 0,0 C -1.5,-10 -7,-18 -16,-15 C -11,-8 -5,-3 0,0 Z"
                fill="#f8fafc"
              />
            </motion.g>
          </g>
          
        </g>
      </svg>
    </div>
  );
}
