import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';

/**
 * Lightweight CSS 3D Floating AI Crystal Orb
 * Zero WebGL overhead, pure GPU transforms, adapts seamlessly to Light & Dark themes.
 */
export const CreateForgeOrb3D = ({ className = '' }) => {
  const ref = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMove = (e) => {
    if (!ref.current || window.matchMedia?.('(pointer: coarse)').matches) return;
    const rect = ref.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -ny * 18, y: nx * 18 });
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      aria-hidden="true"
      className={`relative w-20 h-20 sm:w-24 sm:h-24 select-none ${className}`}
      style={{ perspective: 600 }}
    >
      <motion.div
        animate={{ y: [-5, 5, -5] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
        className="relative w-full h-full flex items-center justify-center"
        style={{
          transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          transition: 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)',
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Outer soft ambient glow */}
        <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(105,85,232,0.45)_0%,rgba(103,232,249,0.28)_48%,transparent_72%)] blur-xl" />

        {/* Orbiting crystal ring 1 */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
          className="absolute w-[92%] h-[92%] rounded-full border border-[#C4B5FD]/55 dark:border-[#67E8F9]/45"
          style={{ transform: 'rotateX(68deg) rotateY(16deg)' }}
        />

        {/* Orbiting crystal ring 2 */}
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 19, repeat: Infinity, ease: 'linear' }}
          className="absolute w-[104%] h-[104%] rounded-full border border-[#F0ABFC]/45 dark:border-[#A78BFA]/45 border-dashed"
          style={{ transform: 'rotateX(62deg) rotateY(-26deg)' }}
        />

        {/* Inner faceted sphere */}
        <div className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gradient-to-br from-[#67E8F9] via-[#6955E8] to-[#27205C] shadow-[inset_-6px_-8px_16px_rgba(17,21,43,0.45),inset_4px_4px_12px_rgba(255,255,255,0.6),0_12px_28px_-6px_rgba(105,85,232,0.65)]">
          {/* Specular highlight */}
          <div className="absolute top-2 left-2.5 w-3.5 h-2 rounded-full bg-white/75 blur-[1px] rotate-[-32deg]" />
          <div className="absolute bottom-2.5 right-2 w-2.5 h-2.5 rounded-full bg-[#F0ABFC]/75 blur-[2px]" />
        </div>
      </motion.div>
    </div>
  );
};
