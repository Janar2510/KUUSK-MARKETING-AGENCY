'use client';

import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

interface Text3DProps {
  text: string;
}

export function Text3D({ text }: Text3DProps) {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, -100]);

  // Massive long shadow effect
  const shadowLayers = Array.from({ length: 50 }).map((_, i) => {
    const depth = i * 2; // Extrude distance
    // Fade color to white/smoke at the end
    const opacity = 1 - (i / 50); 
    return `-${depth}px ${depth}px 0px rgba(255, 255, 255, ${opacity * 0.8})`;
  }).join(', ');

  // Split text by lines or spaces to keep it responsive
  const lines = text.split('\n');

  return (
    <div className="relative w-full overflow-visible py-20">
      <motion.div 
        style={{ y }}
        className="flex flex-col items-start origin-left"
      >
        {lines.map((line, idx) => (
          <span 
            key={idx}
            className="font-heading text-6xl md:text-8xl lg:text-[140px] uppercase leading-[0.8] tracking-tighter"
            style={{
              color: '#111111', // Very dark face
              textShadow: shadowLayers,
              // Adding perspective and tilt matching the reference
              transform: 'rotateX(20deg) rotateY(15deg) rotateZ(-5deg)',
              transformStyle: 'preserve-3d',
              display: 'inline-block',
              margin: 0
            }}
          >
            {line}
          </span>
        ))}
      </motion.div>
      
      {/* Heavy bottom smoke/blur fade out to recreate lighting depth */}
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/80 to-transparent pointer-events-none blur-sm mix-blend-multiply" />
    </div>
  );
}
