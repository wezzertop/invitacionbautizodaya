import React, { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Dove from './Dove';

export default function DoveWithTrail({ startX, endX, startY, endY, duration, delay, flip, className }) {
  const doveRef = useRef(null);
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    const spawnInterval = setInterval(() => {
      if (!doveRef.current) return;
      const rect = doveRef.current.getBoundingClientRect();
      const x = rect.left + rect.width / 2;
      const y = rect.top + rect.height / 2;
      
      // Spawn particle only if the dove is within or close to the visible screen area
      if (x > -50 && x < window.innerWidth + 50 && y > -50 && y < window.innerHeight + 50) {
        const id = Math.random();
        setParticles((prev) => [
          ...prev.slice(-25), // Keep max 25 particles per dove to maintain lightweight performance
          {
            id,
            x: x + (Math.random() - 0.5) * 12,
            y: y + (Math.random() - 0.5) * 12,
            size: 3 + Math.random() * 5,
            rotation: Math.random() * 360,
          }
        ]);
      }
    }, 100); // Dense, fluid trail of golden sparks

    return () => clearInterval(spawnInterval);
  }, []);

  return (
    <>
      {/* Particle Trail */}
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="fixed pointer-events-none z-15 flex items-center justify-center"
          style={{
            left: p.x,
            top: p.y,
            transform: `translate(-50%, -50%) rotate(${p.rotation}deg)`,
          }}
          initial={{ opacity: 0.9, scale: 0.3 }}
          animate={{ 
            opacity: [0.9, 0.9, 0], 
            scale: [0.3, 1.3, 0.1],
            y: [0, -16 - Math.random() * 20], // float upwards gently
            x: [0, (Math.random() - 0.5) * 10]  // slight drift sideways
          }}
          transition={{ duration: 1.3, ease: "easeOut" }}
        >
          {/* Sparkling golden star icon */}
          <svg 
            viewBox="0 0 24 24" 
            className="text-yellow-200 drop-shadow-[0_0_5px_rgba(253,224,71,0.9)]" 
            style={{ width: p.size, height: p.size }} 
            fill="currentColor"
          >
            <path d="M12 0l3 9 9 3-9 3-3 9-3-9-9-3 9-3z" />
          </svg>
        </motion.div>
      ))}

      {/* The Dove */}
      <motion.div
        ref={doveRef}
        animate={{ 
          x: [startX, `calc((${startX} + ${endX}) / 2)`, endX], 
          y: [startY, `calc((${startY} + ${endY}) / 2 - 25vh)`, endY],
          scale: [0.4, 1.8, 0.4],
          rotate: flip ? [-15, 25, -15] : [15, -25, 15]
        }}
        transition={{ 
          duration, 
          repeat: Infinity, 
          ease: "easeInOut", 
          delay 
        }}
        className={`absolute z-20 ${className} drop-shadow-[0_10px_20px_rgba(255,255,255,0.4)]`}
      >
        <Dove size="100%" flip={flip} className="w-full h-full" />
      </motion.div>
    </>
  );
}
